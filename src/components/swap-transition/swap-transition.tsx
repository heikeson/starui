"use client";

import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { DURATION, EXIT_MARGIN, REDUCED_FADE, timed } from "../../lib/motion";

/** 组件切换的过渡形态 */
export type SwapTransitionVariant =
  /** 纯透明度交替，最克制 */
  | "fade"
  /** 旧内容虚化淡出、新内容从虚化里浮出来，适合图文块 */
  | "blur"
  /** 从 0.96 放大落定，适合卡片、指标 */
  | "scale"
  /** 沿 X 轴翻转后换内容，适合开关、布尔状态 */
  | "flip"
  /** 旧内容向上走、新内容从下进，适合计数器、步骤 */
  | "slide";

/** 组件切换属性 */
export interface SwapTransitionProps {
  /** 切换标识；值变化即触发过渡 */
  value?: string | number;
  /** 过渡形态，默认 fade */
  variant?: SwapTransitionVariant;
  /**
   * 整段过渡时长（毫秒），默认 180。
   * 退场与进场按 `EXIT_SHARE` 分配，总时长始终等于这个值。
   */
  duration?: number;
  /** 是否播放动画，默认 true */
  animated?: boolean;
  /** 容器额外类名 */
  className?: string;
  /** 内容 */
  children?: ReactNode;
}

/**
 * 退场占整段时长的比例。
 *
 * 不做交叉淡入淡出，而是「旧的先走完，新的再进」：
 * 两段文字在同一个位置同时半透明，读起来是糊在一起的重影，不是过渡。
 * 0.45 让退场略快于进场，收尾更利落。
 */
const EXIT_SHARE = 0.45;

/**
 * 进场起始态。
 * 落定态统一是 `{ opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0, filter: blur(0px) }`，
 * 每个形态只需要给出「从哪里来」。
 * @param variant 形态
 * @param reduce 是否减弱动效
 * @returns motion 的 initial 目标
 */
function enterState(variant: SwapTransitionVariant, reduce: boolean) {
  if (reduce) return { opacity: 0 };
  switch (variant) {
    case "blur":
      return { opacity: 0, filter: "blur(6px)" };
    case "scale":
      return { opacity: 0, scale: 0.96 };
    case "flip":
      // 从侧面转进来：中间那一帧几乎看不清，换字就不会突兀
      return { opacity: 0, rotateX: -90 };
    case "slide":
      return { opacity: 0, y: 10 };
    default:
      return { opacity: 0 };
  }
}

/**
 * 退场态。
 * 方向与进场相反（slide 向下进、向上走），新旧同时朝一个方向会像整块在位移。
 * @param variant 形态
 * @param reduce 是否减弱动效
 * @returns motion 的 exit 目标
 */
function exitState(variant: SwapTransitionVariant, reduce: boolean) {
  if (reduce) return { opacity: 0 };
  switch (variant) {
    case "blur":
      return { opacity: 0, filter: "blur(6px)" };
    case "scale":
      return { opacity: 0, scale: 0.98 };
    case "flip":
      return { opacity: 0, rotateX: 90 };
    case "slide":
      return { opacity: 0, y: -10 };
    default:
      return { opacity: 0 };
  }
}

/**
 * 组件切换
 * 同一块区域里换内容时给出过渡：开关、标签页、状态卡、多步骤表单都用得上。
 *
 * 只做「一块内容换成另一块」：没有方向、没有路由语义，和 `PageTransition` 是两件事。
 *
 * 三个容易写坏的地方都在这里处理掉了：
 * - **重影**：退场与进场不重叠（`mode="wait"`）。旧的走完新的才进，
 *   否则两段文字半透明地叠在同一位置，读起来是糊的。
 * - **高度**：换内容后容器高度突变会把下方内容顶飞。这里在 render 阶段量旧高度、
 *   在退场结束后量新高度，把容器锁在具体像素上做过渡，结束后交回 `auto`。
 *   调用方不需要传任何开关。
 * - **退场延迟**：`transition` 上的 `delay` 会同时作用于 `exit`，
 *   旧内容会先干等一会儿才开始消失。退场单独挂自己的 `transition`，不带延迟。
 * @param props 切换标识、形态与时长
 * @returns 带过渡状态的容器
 */
export function SwapTransition({
  value,
  variant = "fade",
  duration = DURATION.base,
  animated = true,
  className,
  children,
}: SwapTransitionProps) {
  const reduce = useReducedMotion() ?? false;
  const motionOn = animated && !reduce;

  /** 退场时长与进场时长之和等于 duration，进场接在退场之后 */
  const exitMs = Math.round(duration * EXIT_SHARE);
  const enterMs = duration - exitMs;

  const contentRef = useRef<HTMLDivElement>(null);

  /** 高度过渡期间锁定为具体像素；undefined 表示 auto */
  const [lockedHeight, setLockedHeight] = useState<number | undefined>(undefined);
  /**
   * 内容最近一次的实测高度。
   * 在同一个 effect 里维护，不跨 effect 传值：`mode="wait"` 下新内容要等旧内容退场结束
   * 才挂载，两个 effect 之间的时序不可靠，拆开写就会「起点永远等于终点」，高度过渡不生效。
   */
  const lastHeightRef = useRef(0);
  /**
   * 进场计数。
   * `mode="wait"` 下新内容要等旧内容退场结束才挂载，那一刻 `value` 已经变过了，
   * 只能靠这个计数再触发一次测量。
   */
  const [entered, setEntered] = useState(0);

  /**
   * 高度过渡。
   *
   * 在**新内容已挂载**时比较「上次高度」与「当前高度」：
   * 两者不同才锁定起点、下一帧写到终点，结束后交回 `auto`。
   * 高度一致（含首帧）时不锁定，避免容器被一个多余的像素值卡住。
   */
  useLayoutEffect(() => {
    const node = contentRef.current;
    if (!node || !motionOn) {
      setLockedHeight(undefined);
      return;
    }

    const current = node.offsetHeight;
    const previous = lastHeightRef.current;
    lastHeightRef.current = current;

    if (previous <= 0 || Math.abs(current - previous) < 1) {
      setLockedHeight(undefined);
      return;
    }

    // 先锁回旧高度，下一帧再写新高度，浏览器才有两个可插值的端点
    setLockedHeight(previous);
    const frame = window.requestAnimationFrame(() => setLockedHeight(current));
    // 过渡结束后交回 auto，后续内容再长高就不会被旧像素值卡住
    const timer = window.setTimeout(() => setLockedHeight(undefined), enterMs + EXIT_MARGIN);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [value, entered, motionOn, enterMs]);

  /** 退场结束、新内容已挂载 */
  const handleExitComplete = useCallback(() => {
    setEntered((current) => current + 1);
  }, []);

  const body = (
    <motion.div
      key={String(value)}
      ref={contentRef}
      data-star-swap-transition-current=""
      data-star-motion=""
      initial={motionOn ? enterState(variant, reduce) : false}
      animate={
        reduce
          ? { opacity: 1 }
          : { opacity: 1, x: 0, y: 0, scale: 1, rotateX: 0, filter: "blur(0px)" }
      }
      exit={
        motionOn
          ? {
              ...exitState(variant, reduce),
              // 退场挂自己的 transition：否则组件级 transition 上的 delay 会让旧内容干等
              transition: reduce ? REDUCED_FADE : timed(exitMs, true),
            }
          : undefined
      }
      transition={motionOn ? (reduce ? REDUCED_FADE : timed(enterMs)) : { duration: 0 }}
    >
      {children}
    </motion.div>
  );

  return (
    <div
      data-star-swap-transition=""
      data-variant={variant}
      data-locked-height={String(lockedHeight !== undefined)}
      data-animated={String(animated)}
      className={cn("relative", className)}
      style={{
        // flip 需要透视才有 3D 观感，否则看起来只是压扁
        ...(variant === "flip" ? { perspective: 600 } : null),
        ...(lockedHeight !== undefined
          ? {
              height: lockedHeight,
              // 过渡期间裁掉溢出，旧内容不会露到新内容外面
              overflow: "hidden",
              transitionProperty: motionOn ? "height" : "none",
              // 高度从新内容挂载（退场结束）才开始变，只跟进场这一段对齐
              transitionDuration: `${motionOn ? enterMs : 0}ms`,
              transitionTimingFunction: "var(--star-ease-out)",
            }
          : null),
      }}
    >
      {/*
        animated=false 时直接渲染，不挂 AnimatePresence：
        不进动画却仍留一套退场机制，节点会多存活一帧，语义上也不对。
        mode="wait"：旧的走完新的才进，避免两段内容叠成重影。
      */}
      {motionOn ? (
        <AnimatePresence initial={false} mode="wait" onExitComplete={handleExitComplete}>
          {body}
        </AnimatePresence>
      ) : (
        body
      )}
    </div>
  );
}

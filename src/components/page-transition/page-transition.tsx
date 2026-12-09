"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { DURATION, EXIT_MARGIN, REDUCED_FADE, timed } from "../../lib/motion";

/** 页面切换的过渡形态 */
export type PageTransitionVariant =
  /** 交叉淡出淡入，最通用 */
  | "fade"
  /** 带方向的前后推入，适合前进 / 后退 */
  | "slide"
  /** 新页从 0.98 放大落定，适合详情页 */
  | "scale"
  /** 新页从一侧揭开，旧页原地被遮住，适合同层标签 */
  | "reveal";

/** 切换方向 */
export type PageTransitionDirection = "forward" | "back" | "up" | "down";

/** 页面切换属性 */
export interface PageTransitionProps {
  /**
   * 当前页标识；值变化即触发切换动画。
   * 组件自己维护一个已访问过的 key 栈，用来判断这次是「前进」还是「后退」。
   */
  pageKey?: string | number;
  /** 过渡形态，默认 fade */
  variant?: PageTransitionVariant;
  /**
   * 方向。不传时由 `pageKey` 的历史推断：回到访问过的页算后退，否则算前进。
   * 传了则以传入值为准。
   */
  direction?: PageTransitionDirection;
  /** 切换时长（毫秒），默认 320 */
  duration?: number;
  /** 是否播放动画，默认 true */
  animated?: boolean;
  /** 新页进场完成后回调，适合埋点或聚焦标题 */
  onEntered?: (pageKey: string | number | undefined) => void;
  /** 旧页退场完成后回调 */
  onExited?: (pageKey: string | number | undefined) => void;
  /** 容器额外类名 */
  className?: string;
  /** 页面内容 */
  children?: ReactNode;
}

/** 推入距离（px）：太大像抽屉，太小看不出方向 */
const SLIDE_DISTANCE = 28;

/**
 * 位移目标。
 * `back` 整体取反，前进 / 后退才有「进来 / 出去」的方向差别；
 * 旧页再取反号，新旧朝相反方向走，否则整块内容像在平移。
 * @param direction 方向
 * @param back 是否为后退
 * @param leaving 是否用于退场态
 * @returns `{ x }` 或 `{ y }`
 */
function slideOffset(direction: PageTransitionDirection, back: boolean, leaving: boolean) {
  const sign = (back ? -1 : 1) * (leaving ? -1 : 1);
  const d = SLIDE_DISTANCE * sign;
  if (direction === "up") return { y: d };
  if (direction === "down") return { y: -d };
  return { x: d };
}

/**
 * 揭开的起始裁剪。
 * `inset` 里保留的那一侧就是「尚未揭开」的一侧：从左往右揭开时保留右侧。
 * 旧页不参与揭开（原地被新页遮住），否则中途会露出背景。
 * @param direction 方向
 * @param back 是否为后退
 * @param leaving 是否用于退场态
 * @returns clip-path 值
 */
function revealClip(direction: PageTransitionDirection, back: boolean, leaving: boolean) {
  if (leaving) return "inset(0)";
  if (direction === "up") return back ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)";
  if (direction === "down") return back ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)";
  return back ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";
}

/**
 * 进场起始态。
 * @param variant 形态
 * @param direction 方向
 * @param back 是否为后退
 * @param reduce 是否减弱动效
 * @returns motion 的 initial 目标
 */
function enterState(
  variant: PageTransitionVariant,
  direction: PageTransitionDirection,
  back: boolean,
  reduce: boolean,
) {
  if (reduce) return { opacity: 0 };
  if (variant === "slide") return { opacity: 0, ...slideOffset(direction, back, false) };
  if (variant === "scale") return { opacity: 0, scale: 0.98 };
  if (variant === "reveal") return { clipPath: revealClip(direction, back, false) };
  return { opacity: 0 };
}

/**
 * 退场态。
 * @param variant 形态
 * @param direction 方向
 * @param back 是否为后退
 * @param reduce 是否减弱动效
 * @returns motion 的 exit 目标
 */
function exitState(
  variant: PageTransitionVariant,
  direction: PageTransitionDirection,
  back: boolean,
  reduce: boolean,
) {
  if (reduce) return { opacity: 0 };
  if (variant === "slide") return { opacity: 0, ...slideOffset(direction, back, true) };
  if (variant === "scale") return { opacity: 0, scale: 0.99 };
  // 旧页原地不动：新页盖上来揭开，旧页被逐渐遮住
  if (variant === "reveal") return { opacity: 1 };
  return { opacity: 0 };
}

/**
 * 页面切换
 * 整页替换时的进出场：旧页退场、新页进场，两者短暂重叠，避免内容硬跳。
 *
 * 与 `SwapTransition` 的分工：
 * - 这里是**页**，有方向语义。组件自己维护已访问 key 的栈，回到访问过的页就按「后退」演，
 *   调用方不必自己判断该往哪边推。
 * - 这里是**页**，所以不量高度。页面高度变化本来就该带动滚动条，量高度反而更抖。
 * - 两者都不写全局滚动位置。路由与滚动恢复属于调用方，组件不碰。
 *
 * **进退场只走一套机制**：`AnimatePresence` + `exit`。
 * 不要另写一个绝对定位的退场层再用定时器卸载——两套机制会同时操作同一块内容，
 * 结果是残留、闪烁、以及「退场动画播到一半节点就没了」。
 * @param props 页标识、形态、方向与回调
 * @returns 带进出场状态的容器
 */
export function PageTransition({
  pageKey,
  variant = "fade",
  direction,
  duration = DURATION.slow,
  animated = true,
  onEntered,
  onExited,
  className,
  children,
}: PageTransitionProps) {
  const reduce = useReducedMotion() ?? false;
  const motionOn = animated && !reduce;

  /**
   * 已访问的 key 栈。
   * 用它判断方向：目标 key 在栈里 = 回退；不在 = 前进。
   * 只记 key 不记节点，避免历史页面被一直引用着无法释放。
   */
  const historyRef = useRef<Array<string | number | undefined>>([pageKey]);
  /** 本次切换是否算后退 */
  const [back, setBack] = useState(false);
  /**
   * 是否正在切换。
   * 由「换页」置真，`duration + EXIT_MARGIN` 后复位：退场层卸载的时刻不好精确观测，
   * 用时长兜底比依赖动画回调更稳。调用方可以据此在切换期间禁用交互或挂样式。
   */
  const [switching, setSwitching] = useState(false);
  const switchTimerRef = useRef<number | null>(null);
  /** 上一次的 key，用于在 effect 里判断「真的换页了」 */
  const previousKeyRef = useRef(pageKey);

  // 回调放进 ref，避免调用方每次渲染传新函数就重跑 effect
  const onEnteredRef = useRef(onEntered);
  const onExitedRef = useRef(onExited);
  useEffect(() => {
    onEnteredRef.current = onEntered;
    onExitedRef.current = onExited;
  }, [onEntered, onExited]);

  // 换页：更新方向与历史栈。退场本身交给 AnimatePresence，这里不碰 DOM。
  useEffect(() => {
    if (previousKeyRef.current === pageKey) return;
    const previousKey = previousKeyRef.current;
    previousKeyRef.current = pageKey;

    const history = historyRef.current;
    const visited = history.includes(pageKey);
    setBack(direction === "back" || (direction === undefined && visited));

    if (visited) {
      // 后退：截断到目标位置，后续再前进会重新压入
      historyRef.current = history.slice(0, history.lastIndexOf(pageKey) + 1);
    } else {
      historyRef.current = [...history, pageKey];
    }

    onEnteredRef.current?.(pageKey);
    onExitedRef.current?.(previousKey);

    // 标记切换中，到时自动复位
    if (switchTimerRef.current !== null) {
      window.clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }
    if (motionOn) {
      setSwitching(true);
      switchTimerRef.current = window.setTimeout(() => {
        switchTimerRef.current = null;
        setSwitching(false);
      }, duration + EXIT_MARGIN);
    }
  }, [pageKey, direction, motionOn, duration]);

  // 卸载时清掉定时器，避免对已卸载组件 setState
  useEffect(() => {
    return () => {
      if (switchTimerRef.current !== null) window.clearTimeout(switchTimerRef.current);
    };
  }, []);

  const resolvedDirection = direction ?? (back ? "back" : "forward");

  return (
    <div
      data-star-page-transition=""
      data-variant={variant}
      data-direction={resolvedDirection}
      data-switching={String(switching)}
      data-animated={String(animated)}
      data-back={String(back)}
      className={cn("relative", className)}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={String(pageKey)}
          data-star-page-transition-current=""
          data-star-motion=""
          initial={motionOn ? enterState(variant, resolvedDirection, back, reduce) : false}
          animate={
            reduce
              ? { opacity: 1 }
              : { opacity: 1, x: 0, y: 0, scale: 1, clipPath: "inset(0)" }
          }
          exit={
            motionOn
              ? {
                  ...exitState(variant, resolvedDirection, back, reduce),
                  // 退场挂自己的 transition，避免组件级 transition 的缓动方向反过来
                  transition: reduce ? REDUCED_FADE : timed(duration, true),
                }
              : undefined
          }
          transition={motionOn ? (reduce ? REDUCED_FADE : timed(duration)) : { duration: 0 }}
          className="relative"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

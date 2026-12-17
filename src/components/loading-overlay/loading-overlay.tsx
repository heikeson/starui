"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ScopedPortal } from "../portal";
import { Spinner } from "../spinner";
import { cn } from "../../lib/cn";
import { useBodyScrollLock } from "../../hooks/use-body-scroll-lock";
import { DURATION, EXIT_MARGIN } from "../../lib/motion";

/**
 * 退场时长 + 一帧余量。
 * 遮罩走 `--star-duration-fast`，定时器与动画帧若严格相等，尾帧会被切掉。
 */
const EXIT_MS = DURATION.fast + EXIT_MARGIN;

/** 加载遮罩形态 */
export type LoadingOverlayVariant = "overlay" | "fullscreen" | "inline";

/** 加载遮罩属性 */
export interface LoadingOverlayProps {
  /** 是否显示；false 时先播退场再卸载 */
  loading?: boolean;
  /** 形态：覆盖父容器 / 覆盖视口 / 内联占位，默认 overlay */
  variant?: LoadingOverlayVariant;
  /** 遮罩上的主文案，默认「加载中」 */
  label?: ReactNode;
  /** 主文案下的补充说明 */
  description?: ReactNode;
  /** 完全自定义中央内容，传入后忽略 label / description / spinner */
  children?: ReactNode;
  /** 是否显示转圈，默认 true */
  spinner?: boolean;
  /** 转圈尺寸，默认 lg */
  spinnerSize?: "sm" | "md" | "lg";
  /** 遮罩不透明度（0 ~ 1），默认 0.72 */
  opacity?: number;
  /** 模糊背景（px），默认 0；大于 0 时对下层内容做背景模糊 */
  blur?: number;
  /** 遮罩是否拦截指针事件，默认 true */
  blocking?: boolean;
  /** 点击遮罩回调；提供后遮罩可点击 */
  onClick?: () => void;
  /** 是否播放入场 / 退场动画，默认 true */
  animated?: boolean;
  /** 进入延迟（毫秒），默认 120；短任务不会闪一下遮罩 */
  delay?: number;
  /** 最短可见时长（毫秒），默认 300；避免闪一下就没 */
  minDuration?: number;
  /** 额外类名 */
  className?: string;
  /** 遮罩层额外类名 */
  backdropClassName?: string;
  /** 无障碍角色，默认 status；全屏阻塞式可传 alertdialog */
  role?: "status" | "alert" | "alertdialog";
}

/**
 * 读取「减弱动效」偏好。
 * 挂载后才能读：服务端拿不到该偏好，渲染期读会造成水合不一致。
 * @returns 是否要求减少动效
 */
function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(query.matches);
    const onChange = () => setReduce(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduce;
}

/**
 * 加载遮罩
 * 覆盖父容器、整个视口或作为内联占位，覆盖模式下中央是转圈加文案。
 *
 * 三个容易被忽略的点都在这里处理掉了：
 * - **防闪烁**：`delay` 内完成的任务不显示遮罩，`minDuration` 保证出现后不会一闪而过；
 * - **滚动锁定**：全屏形态挂载时锁 `body` 滚动，卸载或退场结束时恢复，并记住原值；
 * - **退场不闪断**：`loading` 转 false 后先播完退场再卸载节点，而不是立即抽掉。
 * @param props 显示状态、形态、文案与动画参数
 * @returns 遮罩元素；未显示且退场结束时返回 null
 */
export function LoadingOverlay({
  loading = false,
  variant = "overlay",
  label = "加载中",
  description,
  children,
  spinner = true,
  spinnerSize = "lg",
  opacity = 0.72,
  blur = 0,
  blocking = true,
  onClick,
  animated = true,
  delay = 120,
  minDuration = 300,
  className,
  backdropClassName,
  role = "status",
}: LoadingOverlayProps) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const labelId = `${baseId}-label`;
  const descriptionId = `${baseId}-description`;

  // 初始一律不挂载：`delay` 必须从第一次渲染就生效，否则首帧会先闪一下遮罩再等延迟。
  // 副作用里再按 loading 决定是否在 delay 之后挂上。
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const shownAtRef = useRef(0);
  const delayTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  /**
   * 清理全部定时器。
   * 三条路径（延迟显示、最短可见、退场卸载）各自持有一个 id，漏掉任何一个都会在
   * 快速开合时留下「已经卸载却还在 setState」的尾巴。
   */
  function clearTimers() {
    if (delayTimerRef.current !== null) {
      window.clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
  }

  useEffect(() => {
    clearTimers();

    if (loading) {
      // 已经在显示：保持原状，不重置最短可见的计时起点
      if (mounted) {
        setVisible(true);
        return;
      }
      if (delay > 0) {
        delayTimerRef.current = window.setTimeout(() => {
          delayTimerRef.current = null;
          shownAtRef.current = Date.now();
          setMounted(true);
          setVisible(true);
        }, delay);
      } else {
        shownAtRef.current = Date.now();
        setMounted(true);
        setVisible(true);
      }
      return;
    }

    // 还没显示就被取消：直接归零，不播退场
    if (!mounted) {
      setVisible(false);
      return;
    }

    setVisible(false);
    const elapsed = shownAtRef.current ? Date.now() - shownAtRef.current : minDuration;
    const wait = Math.max(0, minDuration - elapsed);
    const exit = animated && !reduce ? EXIT_MS : 0;

    hideTimerRef.current = window.setTimeout(() => {
      hideTimerRef.current = null;
      exitTimerRef.current = window.setTimeout(() => {
        exitTimerRef.current = null;
        setMounted(false);
      }, exit);
    }, wait);
  }, [loading, mounted, delay, minDuration, animated, reduce]);

  // 卸载时清空所有定时器，避免对已卸载组件 setState
  useEffect(() => clearTimers, []);

  const fullscreen = variant === "fullscreen";

  // 全屏形态锁页面滚动：走共用的引用计数，多个浮层同时打开也不会把页面永久锁死
  useBodyScrollLock(fullscreen && mounted);

  if (!mounted) return null;

  const show = visible || !animated || reduce;
  // 退场期间已经不可交互，趁着淡出仍在的这 120ms 不能继续挡住下层点击
  const blockingPointer = blocking && visible ? "pointer-events-auto" : "pointer-events-none";
  const describedBy = description ? descriptionId : undefined;

  const content = children ?? (
    <>
      {spinner ? <Spinner size={spinnerSize} label="" tone="primary" /> : null}
      <span id={labelId} className="text-sm font-medium text-[var(--star-fg)]">
        {label}
      </span>
      {description ? (
        <span id={descriptionId} className="text-xs text-[var(--star-fg-3)]">
          {description}
        </span>
      ) : null}
    </>
  );

  const backdropStyle: CSSProperties = {
    opacity: show ? 1 : 0,
    transitionProperty: animated && !reduce ? "opacity" : "none",
    transitionDuration: `${DURATION.fast}ms`,
    transitionTimingFunction: "var(--star-ease-out)",
  };

  const panelStyle: CSSProperties = {
    opacity: show ? 1 : 0,
    transform: show || reduce ? "none" : "translateY(4px) scale(0.98)",
    transitionProperty: animated && !reduce ? "opacity,transform" : "none",
    transitionDuration: `${DURATION.fast}ms`,
    transitionTimingFunction: "var(--star-ease-out)",
  };

  const overlay = (
    <div
      data-star-loading-overlay=""
      data-variant={variant}
      data-visible={String(show)}
      data-blocking={String(blocking)}
      data-blurred={String(blur > 0)}
      data-clickable={String(Boolean(onClick))}
      role={role}
      aria-live={role === "status" ? "polite" : undefined}
      aria-busy={loading || undefined}
      aria-labelledby={children ? undefined : labelId}
      aria-describedby={children ? undefined : describedBy}
      onClick={onClick}
      className={cn(
        "flex items-center justify-center",
        fullscreen ? "fixed inset-0" : "absolute inset-0",
        blockingPointer,
        onClick && "cursor-pointer",
        backdropClassName,
      )}
      style={{
        zIndex: fullscreen ? "var(--star-z-overlay)" : undefined,
        ...backdropStyle,
      }}
    >
      <div
        aria-hidden="true"
        data-star-loading-overlay-backdrop=""
        className="absolute inset-0 bg-[var(--star-bg)]"
        style={{
          opacity,
          backdropFilter: blur > 0 ? `blur(${blur}px)` : undefined,
        }}
      />
      <div
        data-star-motion=""
        data-star-loading-overlay-panel=""
        className={cn(
          "relative flex flex-col items-center gap-2 rounded-[var(--star-radius-md)] px-5 py-4",
          "bg-[var(--star-surface)] shadow-[var(--star-shadow-pop)]",
          className,
        )}
        style={panelStyle}
      >
        {content}
      </div>
    </div>
  );

  return fullscreen ? <ScopedPortal>{overlay}</ScopedPortal> : overlay;
}

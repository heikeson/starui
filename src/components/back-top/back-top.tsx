"use client";

import { useEffect, useState } from "react";
import { ScopedPortal } from "../portal";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { EASE_IN_FAST, REDUCED_FADE, SPRING_POP } from "../../lib/motion";

/** 回到顶部属性 */
export interface BackTopProps {
  /** 滚动超过多少像素后出现，默认 240 */
  threshold?: number;
  /** 自定义滚动容器；不传则用 window */
  target?: () => HTMLElement | null;
  /** 无障碍名称，默认「回到顶部」 */
  label?: string;
  /** 是否播放入场 / 退场动画，默认 true */
  animated?: boolean;
  /** 四角位置，默认 bottom-right */
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  /** 外观：纯图标 / 环形进度 */
  variant?: "icon" | "progress";
  /**
   * 挂载容器，默认 `document.body`。
   * 浮层必须脱离带 `container-type` / `transform` 的祖先，否则 `fixed` 会以祖先为包含块。
   */
  container?: HTMLElement | null;
  /** 追加到根节点的类名 */
  className?: string;
}

const POSITION_CLASS = {
  "top-left": "left-4 top-[calc(1rem+env(safe-area-inset-top))]",
  "top-right": "right-4 top-[calc(1rem+env(safe-area-inset-top))]",
  "bottom-left": "left-4 bottom-[calc(1rem+env(safe-area-inset-bottom))]",
  "bottom-right": "right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))]",
} as const;

/**
 * 回到顶部
 * 监听滚动位置，超过阈值时浮出按钮；点击后平滑滚回顶部。
 * 出现 / 消失走弹簧与短曲线，退场不拖沓。
 * @param props 阈值、滚动容器与动画开关
 * @returns 悬浮按钮（未达阈值时不渲染）
 */
export function BackTop({
  threshold = 240,
  target,
  label = "回到顶部",
  animated = true,
  position = "bottom-right",
  variant = "icon",
  container,
  className,
}: BackTopProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const element = target?.() ?? null;
    const scrollHost: HTMLElement | Window = element ?? window;

    function handleScroll() {
      const top = element ? element.scrollTop : window.scrollY;
      setVisible(top > threshold);
      const max = element
        ? Math.max(1, element.scrollHeight - element.clientHeight)
        : Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, top / max)));
    }

    handleScroll();
    scrollHost.addEventListener("scroll", handleScroll, { passive: true });
    return () => scrollHost.removeEventListener("scroll", handleScroll);
  }, [target, threshold]);

  function scrollToTop() {
    const element = target?.() ?? null;
    if (element) {
      element.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      return;
    }
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  const portalTarget = container ?? (typeof document === "undefined" ? null : document.body);
  const content = (
    <AnimatePresence>
      {visible ? (
        <motion.button
          key="back-top"
          type="button"
          aria-label={label}
          onClick={scrollToTop}
          data-star-back-top=""
          data-star-motion=""
          data-variant={variant}
          data-position={position}
          initial={!animated ? false : reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={
            !animated
              ? { opacity: 0, pointerEvents: "none", transition: { duration: 0 } }
              : reduce
                ? { opacity: 0, pointerEvents: "none", transition: REDUCED_FADE }
                : { opacity: 0, scale: 0.96, pointerEvents: "none", transition: EASE_IN_FAST }
          }
          transition={animated && !reduce ? SPRING_POP : { duration: 0 }}
          className={cn(
            "fixed z-[var(--star-z-popover)]",
            POSITION_CLASS[position],
            "inline-flex size-10 touch-manipulation items-center justify-center rounded-full",
            "border border-[var(--star-border)] bg-[var(--star-surface)] text-[var(--star-fg-2)]",
            "shadow-[var(--star-shadow-pop)]",
            "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
            "hover:text-[var(--star-fg)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
            className,
          )}
        >
          <svg
            viewBox="0 0 40 40"
            data-star-motion=""
            className={cn(
              "absolute inset-0 size-full -rotate-90",
              "transition-[opacity,scale] duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
              variant === "progress" ? "scale-100 opacity-100" : "scale-90 opacity-0",
            )}
            aria-hidden="true"
          >
            <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="2" />
            <circle
              cx="20"
              cy="20"
              r="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="transition-[stroke-dashoffset] duration-[var(--star-duration-fast)] ease-[var(--star-ease-out)]"
              strokeDasharray={2 * Math.PI * 17}
              strokeDashoffset={2 * Math.PI * 17 * (1 - progress)}
            />
          </svg>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
            data-star-motion=""
            className={cn(
              "relative size-4 transition-transform duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
              variant === "progress" && "scale-90",
            )}
          >
            <path d="m6 14 6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      ) : null}
    </AnimatePresence>
  );

  if (!mounted) return null;
  return <ScopedPortal container={portalTarget}>{content}</ScopedPortal>;
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { EASE_IN_FAST, SPRING_POP } from "../../lib/motion";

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
  className?: string;
}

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
  className,
}: BackTopProps) {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const element = target?.() ?? null;
    const scrollHost: HTMLElement | Window = element ?? window;

    function handleScroll() {
      const top = element ? element.scrollTop : window.scrollY;
      setVisible(top > threshold);
    }

    handleScroll();
    scrollHost.addEventListener("scroll", handleScroll, { passive: true });
    return () => scrollHost.removeEventListener("scroll", handleScroll);
  }, [target, threshold]);

  function scrollToTop() {
    const element = target?.() ?? null;
    if (element) {
      element.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          key="back-top"
          type="button"
          aria-label={label}
          onClick={scrollToTop}
          data-star-motion=""
          initial={animated ? { opacity: 0, y: 10, scale: 0.94 } : false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={animated ? { opacity: 0, scale: 0.96, transition: EASE_IN_FAST } : { opacity: 0 }}
          transition={animated && !reduce ? SPRING_POP : { duration: 0 }}
          className={cn(
            "fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40",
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
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
            className="size-4"
          >
            <path d="m6 14 6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}

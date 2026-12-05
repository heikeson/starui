"use client";

import { Children, useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { SPRING_SOFT } from "../../lib/motion";

/** 轮播属性 */
export interface CarouselProps {
  /** 每一页 */
  children: ReactNode;
  /** 自动播放，默认 false */
  autoPlay?: boolean;
  /** 自动播放间隔（毫秒），默认 4000 */
  interval?: number;
  /** 到最后一张后是否回到第一张，默认 true */
  loop?: boolean;
  /** 是否显示圆点，默认 true */
  showDots?: boolean;
  /** 是否显示左右箭头，默认 true */
  showArrows?: boolean;
  /** 是否播放滑动动画，默认 true */
  animated?: boolean;
  /** 无障碍名称 */
  label?: string;
  className?: string;
}

/**
 * 轮播
 * 轨道按页宽做百分比位移，交给弹簧推进，切换过程不会因为图片尺寸不同而抖动；
 * 箭头、圆点、左右方向键都能换页，悬停时暂停自动播放。
 * @param props 页、自动播放与开关
 * @returns 轮播容器
 */
export function Carousel({
  children,
  autoPlay = false,
  interval = 4000,
  loop = true,
  showDots = true,
  showArrows = true,
  animated = true,
  label = "轮播",
  className,
}: CarouselProps) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const total = slides.length;
  const motionOn = animated && !reduce;

  function go(next: number) {
    if (!total) return;
    if (next < 0) setIndex(loop ? total - 1 : 0);
    else if (next >= total) setIndex(loop ? 0 : total - 1);
    else setIndex(next);
  }

  useEffect(() => {
    if (!autoPlay || paused || total <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (loop ? (current + 1) % total : Math.min(current + 1, total - 1)));
    }, interval);
    return () => window.clearInterval(timer);
  }, [autoPlay, paused, interval, loop, total]);

  if (!total) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      data-star-motion=""
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(index - 1);
        if (event.key === "ArrowRight") go(index + 1);
      }}
      tabIndex={0}
      className={cn(
        "group relative overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        className,
      )}
    >
      <motion.div
        className="flex"
        animate={{ x: `${-index * 100}%` }}
        transition={motionOn ? SPRING_SOFT : { duration: 0 }}
      >
        {slides.map((slide, slideIndex) => (
          <div
            key={slideIndex}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} / ${total}`}
            aria-hidden={slideIndex !== index}
            className="w-full shrink-0"
          >
            {slide}
          </div>
        ))}
      </motion.div>

      {showArrows && total > 1 ? (
        <>
          <button
            type="button"
            aria-label="上一张"
            onClick={() => go(index - 1)}
            className={cn(
              "absolute left-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full",
              "border border-[var(--star-border)] bg-[var(--star-surface)]/90 text-[var(--star-fg-2)] shadow-[var(--star-shadow-pop)]",
              "transition-[color,background-color,opacity] duration-[var(--star-duration)]",
              "opacity-60 focus-visible:opacity-100 group-hover:opacity-100 hover:text-[var(--star-fg)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
            )}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
              <path d="m14 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="下一张"
            onClick={() => go(index + 1)}
            className={cn(
              "absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full",
              "border border-[var(--star-border)] bg-[var(--star-surface)]/90 text-[var(--star-fg-2)] shadow-[var(--star-shadow-pop)]",
              "transition-[color,background-color,opacity] duration-[var(--star-duration)]",
              "opacity-60 focus-visible:opacity-100 group-hover:opacity-100 hover:text-[var(--star-fg)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
            )}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
              <path d="m10 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </>
      ) : null}

      {showDots && total > 1 ? (
        <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
          {slides.map((_, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              aria-label={`第 ${dotIndex + 1} 张`}
              aria-current={dotIndex === index ? "true" : undefined}
              onClick={() => go(dotIndex)}
              className={cn(
                "h-1.5 rounded-full transition-[width,background-color] duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                dotIndex === index
                  ? "w-5 bg-[var(--star-primary)]"
                  : "w-1.5 bg-[var(--star-border-strong)] hover:bg-[var(--star-fg-3)]",
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

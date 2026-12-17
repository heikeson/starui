"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { DURATION, SPRING_SOFT, timed } from "../../lib/motion";

/** 轮播切换效果 */
export type CarouselEffect = "slide" | "fade";

/** 轮播方向 */
export type CarouselOrientation = "horizontal" | "vertical";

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
  /** 是否显示箭头，默认 true */
  showArrows?: boolean;
  /** 切换效果，默认 slide */
  effect?: CarouselEffect;
  /** 方向，默认 horizontal；vertical 需要给根节点一个固定高度 */
  orientation?: CarouselOrientation;
  /** 支持指针拖拽，默认 false */
  draggable?: boolean;
  /** 是否播放动画，默认 true */
  animated?: boolean;
  /** 无障碍名称 */
  label?: string;
  /** 追加到根节点的类名 */
  className?: string;
}

/**
 * 轮播
 * slide 用轨道位移，fade 用叠层透明度；支持横向 / 纵向与指针拖拽。
 * @param props 页、自动播放、效果与方向
 * @returns 轮播容器
 */
export function Carousel({
  children,
  autoPlay = false,
  interval = 4000,
  loop = true,
  showDots = true,
  showArrows = true,
  effect = "slide",
  orientation = "horizontal",
  draggable = false,
  animated = true,
  label = "轮播",
  className,
}: CarouselProps) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [slideSize, setSlideSize] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const reduce = useReducedMotion();
  const total = slides.length;
  const vertical = orientation === "vertical";
  const motionOn = animated && !reduce;
  const paused = hovered || focused || dragging;

  function go(next: number) {
    if (!total) return;
    if (next < 0) setIndex(loop ? total - 1 : 0);
    else if (next >= total) setIndex(loop ? 0 : total - 1);
    else setIndex(next);
  }

  useEffect(() => {
    if (!autoPlay || paused || total <= 1 || reduce) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (loop ? (current + 1) % total : Math.min(current + 1, total - 1)));
    }, interval);
    return () => window.clearInterval(timer);
  }, [autoPlay, paused, interval, loop, total, reduce]);

  // 拖拽跟手需要知道单页像素尺寸；布局变化后重新量一次
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const measure = () => setSlideSize(vertical ? node.clientHeight : node.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [vertical]);

  if (!total) return null;

  const hasSize = slideSize > 0;
  const trackPosition = -index * slideSize + dragOffset;
  const trackTarget = hasSize
    ? vertical
      ? { y: trackPosition }
      : { x: trackPosition }
    : vertical
      ? { y: `${-index * 100}%` }
      : { x: `${-index * 100}%` };
  const arrowClass =
    "absolute z-10 inline-flex size-8 items-center justify-center rounded-full border border-[var(--star-border)] bg-[var(--star-surface)]/90 text-[var(--star-fg-2)] shadow-[var(--star-shadow-pop)] transition-[color,background-color,opacity] duration-[var(--star-duration)] opacity-60 group-hover:opacity-100 hover:text-[var(--star-fg)] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]";

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      data-star-carousel=""
      data-star-motion=""
      data-effect={effect}
      data-orientation={orientation}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
      }}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={(event) => {
        const previous = vertical ? event.key === "ArrowUp" : event.key === "ArrowLeft";
        const next = vertical ? event.key === "ArrowDown" : event.key === "ArrowRight";
        if (previous) go(index - 1);
        if (next) go(index + 1);
      }}
      onPointerDown={(event) => {
        if (!draggable) return;
        suppressClick.current = false;
        if (event.button !== 0) return;
        if ((event.target as Element).closest("button")) return;
        dragStart.current = { x: event.clientX, y: event.clientY };
        setDragOffset(0);
        setDragging(true);
        event.currentTarget.setPointerCapture?.(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!draggable || !dragStart.current) return;
        const raw = vertical
          ? event.clientY - dragStart.current.y
          : event.clientX - dragStart.current.x;
        // 非循环模式在首尾继续拖时加阻尼，提示已经到头
        const atEdge = !loop && ((index === 0 && raw > 0) || (index === total - 1 && raw < 0));
        setDragOffset(atEdge ? raw * 0.3 : raw);
      }}
      onPointerUp={(event) => {
        if (!draggable || !dragStart.current) {
          setDragging(false);
          setDragOffset(0);
          return;
        }
        const delta = vertical ? event.clientY - dragStart.current.y : event.clientX - dragStart.current.x;
        dragStart.current = null;
        setDragging(false);
        setDragOffset(0);
        if (Math.abs(delta) > 8) suppressClick.current = true;
        if (Math.abs(delta) > 40) go(index + (delta < 0 ? 1 : -1));
      }}
      onPointerCancel={() => {
        dragStart.current = null;
        suppressClick.current = false;
        setDragging(false);
        setDragOffset(0);
      }}
      onClickCapture={(event) => {
        if (!draggable || !suppressClick.current) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick.current = false;
      }}
      tabIndex={0}
      className={cn(
        "group relative overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        draggable && "select-none",
        draggable && (vertical ? "touch-pan-x cursor-grab active:cursor-grabbing" : "touch-pan-y cursor-grab active:cursor-grabbing"),
        className,
      )}
    >
      {effect === "fade" ? (
        <div className="grid">
          {slides.map((slide, slideIndex) => (
            <motion.div
              key={slideIndex}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} / ${total}`}
              aria-hidden={slideIndex !== index}
              // 非活动页里的链接 / 按钮不该被 Tab 到，aria-hidden 单独拦不住焦点
              inert={slideIndex !== index || undefined}
              animate={{ opacity: slideIndex === index ? 1 : 0 }}
              transition={motionOn ? timed(DURATION.base) : { duration: 0 }}
              className={cn(
                "[grid-area:1/1]",
                slideIndex !== index && "pointer-events-none",
              )}
            >
              {slide}
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          data-star-carousel-track=""
          className={cn("flex", vertical && "h-full flex-col")}
          animate={trackTarget}
          transition={motionOn ? (dragging ? { duration: 0 } : SPRING_SOFT) : { duration: 0 }}
        >
          {slides.map((slide, slideIndex) => (
            <div
              key={slideIndex}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} / ${total}`}
              aria-hidden={slideIndex !== index}
              inert={slideIndex !== index || undefined}
              className={cn("w-full shrink-0", vertical && "h-full")}
            >
              {slide}
            </div>
          ))}
        </motion.div>
      )}

      {showArrows && total > 1 ? (
        <>
          <button
            type="button"
            aria-label={vertical ? "上一张" : "上一张"}
            onClick={() => go(index - 1)}
            className={cn(
              arrowClass,
              vertical ? "left-1/2 top-2 -translate-x-1/2" : "left-2 top-1/2 -translate-y-1/2",
            )}
          >
            {vertical ? "↑" : "‹"}
          </button>
          <button
            type="button"
            aria-label="下一张"
            onClick={() => go(index + 1)}
            className={cn(
              arrowClass,
              vertical ? "bottom-2 left-1/2 -translate-x-1/2" : "right-2 top-1/2 -translate-y-1/2",
            )}
          >
            {vertical ? "↓" : "›"}
          </button>
        </>
      ) : null}

      {showDots && total > 1 ? (
        <div
          className={cn(
            "absolute flex",
            vertical ? "right-2 top-1/2 -translate-y-1/2 flex-col" : "inset-x-0 bottom-2 justify-center",
          )}
        >
          {slides.map((_, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              aria-label={`第 ${dotIndex + 1} 张`}
              aria-current={dotIndex === index ? "true" : undefined}
              onClick={() => go(dotIndex)}
              className="group/dot grid size-5 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              <span
                aria-hidden="true"
                data-star-motion=""
                className={cn(
                  "block rounded-full transition-[width,height,background-color] ease-[var(--star-ease-out)]",
                  animated ? "duration-[var(--star-duration)]" : "duration-0",
                  dotIndex === index
                    ? vertical
                      ? "h-4 w-1.5 bg-[var(--star-primary)]"
                      : "h-1.5 w-4 bg-[var(--star-primary)]"
                    : vertical
                      ? "size-1.5 bg-[var(--star-border-strong)] group-hover/dot:bg-[var(--star-fg-3)]"
                      : "size-1.5 bg-[var(--star-border-strong)] group-hover/dot:bg-[var(--star-fg-3)]",
                )}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

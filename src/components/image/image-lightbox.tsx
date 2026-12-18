"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { ScopedPortal } from "../portal";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { clamp } from "../../lib/math";
import { useBodyScrollLock } from "../../hooks/use-body-scroll-lock";
import { EASE_OUT_FAST, REDUCED_FADE, SPRING_POP, SPRING_SOFT } from "../../lib/motion";
import { CloseGlyph } from "../icon/glyphs";
import type { ImageLightboxItem, ImageLightboxProps } from "./image";

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.25;

function clampZoom(value: number) {
  return clamp(Number(value.toFixed(2)), MIN_ZOOM, MAX_ZOOM);
}

function ZoomIcon({ type }: { type: "in" | "out" | "reset" }) {
  if (type === "reset") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
        <path d="M4.5 9a8 8 0 1 1 .4 5.4" strokeLinecap="round" />
        <path d="M4 4.5V9h4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 4 4M8 10.5h5" strokeLinecap="round" />
      {type === "in" ? <path d="M10.5 8v5" strokeLinecap="round" /> : null}
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true" className="size-5">
      <path
        d={direction === "left" ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * 图片灯箱
 * portal 到 body，支持滚轮 / 按钮缩放、拖拽平移、双击在 1× 与 2× 间切换；
 * 传入 `images` 后可用左右按钮或方向键循环切换图片。
 * Esc、点遮罩或关闭按钮退出，并在关闭后把焦点还给触发元素。
 * @param props 开关、图片集合与说明
 * @returns 灯箱层
 */
export function ImageLightbox({
  open,
  onOpenChange,
  src,
  alt,
  caption,
  images,
  index,
  defaultIndex = 0,
  onIndexChange,
  className,
}: ImageLightboxProps) {
  const [mounted, setMounted] = useState(false);
  const [uncontrolledIndex, setUncontrolledIndex] = useState(defaultIndex);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const onOpenChangeRef = useRef(onOpenChange);
  const reduce = useReducedMotion();

  const items: ImageLightboxItem[] = images?.length
    ? [...images]
    : src
      ? [{ src, alt: alt ?? "", caption }]
      : [];
  const activeIndex = items.length
    ? Math.min(Math.max(index ?? uncontrolledIndex, 0), items.length - 1)
    : 0;
  const active = items[activeIndex];
  const multiple = items.length > 1;

  function goTo(next: number) {
    if (!multiple) return;
    const wrapped = ((next % items.length) + items.length) % items.length;
    // 切图立即复位视角，避免新图先按上一张的缩放渲染一帧
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setDragging(false);
    setUncontrolledIndex(wrapped);
    onIndexChange?.(wrapped);
  }

  const goToRef = useRef<(delta: number) => void>(() => {});
  goToRef.current = (delta) => goTo(activeIndex + delta);

  useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
  }, [onOpenChange]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 灯箱打开时锁页面滚动：走共用的引用计数，和全屏遮罩同时打开也不会把页面锁死
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onOpenChangeRef.current(false);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToRef.current(-1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToRef.current(1);
        return;
      }
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setZoom((current) => clampZoom(current + ZOOM_STEP));
      }
      if (event.key === "-") {
        event.preventDefault();
        setZoom((current) => {
          const next = clampZoom(current - ZOOM_STEP);
          if (next === MIN_ZOOM) setOffset({ x: 0, y: 0 });
          return next;
        });
      }
      if (event.key === "0") {
        event.preventDefault();
        setZoom(1);
        setOffset({ x: 0, y: 0 });
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [open]);

  // 每次打开都回到调用方指定的起始图；受控模式下完全交给 index。
  useLayoutEffect(() => {
    if (open && index === undefined) setUncontrolledIndex(defaultIndex);
  }, [open, defaultIndex, index]);

  // 切图或重新打开时复位缩放与位移，避免把上一张的视角带到下一张。
  useEffect(() => {
    if (!open) return;
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setDragging(false);
  }, [open, activeIndex]);

  function close() {
    onOpenChange(false);
  }

  function zoomTo(next: number) {
    const value = clampZoom(next);
    setZoom(value);
    if (value === MIN_ZOOM) setOffset({ x: 0, y: 0 });
  }

  function toggleZoom() {
    if (zoom > 1) {
      zoomTo(1);
      return;
    }
    zoomTo(2);
  }

  function handleWheel(event: ReactWheelEvent<HTMLDivElement>) {
    event.preventDefault();
    zoomTo(zoom + (event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP));
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLImageElement>) {
    if (zoom <= 1) return;
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    };
    setDragging(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLImageElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    setOffset({
      x: drag.originX + event.clientX - drag.startX,
      y: drag.originY + event.clientY - drag.startY,
    });
  }

  function endDrag(event: ReactPointerEvent<HTMLImageElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  const imageTransition = dragging ? { duration: 0 } : reduce ? REDUCED_FADE : SPRING_SOFT;

  return (
    <>
      {mounted
        ? (
          <ScopedPortal>
            <AnimatePresence>
              {open && active ? (
                <motion.div
                  key="image-lightbox"
                  role="dialog"
                  aria-modal="true"
                  aria-label={active.alt || "图片预览"}
                  data-star-lightbox=""
                  data-star-motion=""
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    transition: reduce ? REDUCED_FADE : EASE_OUT_FAST,
                  }}
                  transition={reduce ? REDUCED_FADE : SPRING_POP}
                  onClick={close}
                  className={cn(
                    "fixed inset-0 z-[var(--star-z-overlay)] flex items-center justify-center overflow-hidden",
                    "bg-[color-mix(in_oklab,var(--star-code-bg)_94%,transparent)]",
                    "text-[var(--star-code-fg)] backdrop-blur-xl",
                    className,
                  )}
                >
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,var(--star-code-highlight),transparent_62%)]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />

                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 p-4 sm:p-6"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <div className="pointer-events-auto max-w-[min(70vw,36rem)] rounded-[var(--star-radius-lg)] border border-[var(--star-code-border)] bg-[color-mix(in_oklab,var(--star-code-bg)_78%,transparent)] px-3.5 py-2.5 shadow-[var(--star-shadow-float)] backdrop-blur-md">
                      <p className="truncate text-sm font-medium">{active.alt}</p>
                      <p className="mt-0.5 truncate text-star-xs text-[var(--star-code-muted)]">
                        {active.caption ??
                          caption ??
                          (multiple
                            ? "← → 切换 · 双击放大 · 滚轮缩放 · 拖拽平移"
                            : "双击放大 · 滚轮缩放 · 拖拽平移")}
                      </p>
                    </div>

                    <button
                      ref={closeRef}
                      type="button"
                      aria-label="关闭预览"
                      onClick={(event) => {
                        event.stopPropagation();
                        close();
                      }}
                      className="pointer-events-auto inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--star-code-border)] bg-[color-mix(in_oklab,var(--star-code-bg)_78%,transparent)] text-[var(--star-code-fg)] shadow-[var(--star-shadow-float)] backdrop-blur-md transition-[background-color,transform] duration-[var(--star-duration)] ease-[var(--star-ease-standard)] hover:scale-105 hover:bg-[var(--star-code-highlight)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-code-keyword)]"
                    >
                      <CloseGlyph className="size-4" strokeWidth={1.9} />
                    </button>
                  </div>

                  {multiple ? (
                    <>
                      <button
                        type="button"
                        aria-label="上一张"
                        onClick={(event) => {
                          event.stopPropagation();
                          goTo(activeIndex - 1);
                        }}
                        className="absolute left-3 top-1/2 z-30 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--star-code-border)] bg-[color-mix(in_oklab,var(--star-code-bg)_78%,transparent)] text-[var(--star-code-fg)] shadow-[var(--star-shadow-float)] backdrop-blur-md transition-[background-color,transform] duration-[var(--star-duration)] ease-[var(--star-ease-standard)] hover:scale-105 hover:bg-[var(--star-code-highlight)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-code-keyword)] sm:left-6"
                      >
                        <ChevronIcon direction="left" />
                      </button>
                      <button
                        type="button"
                        aria-label="下一张"
                        onClick={(event) => {
                          event.stopPropagation();
                          goTo(activeIndex + 1);
                        }}
                        className="absolute right-3 top-1/2 z-30 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--star-code-border)] bg-[color-mix(in_oklab,var(--star-code-bg)_78%,transparent)] text-[var(--star-code-fg)] shadow-[var(--star-shadow-float)] backdrop-blur-md transition-[background-color,transform] duration-[var(--star-duration)] ease-[var(--star-ease-standard)] hover:scale-105 hover:bg-[var(--star-code-highlight)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-code-keyword)] sm:right-6"
                      >
                        <ChevronIcon direction="right" />
                      </button>
                    </>
                  ) : null}

                  <div
                    className={cn(
                      "relative z-0 flex h-full w-full items-center justify-center overflow-hidden px-4 pb-24 pt-24 sm:px-10",
                      zoom > 1 ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in",
                    )}
                    onWheel={handleWheel}
                  >
                    <motion.img
                      src={active.src}
                      alt={active.alt}
                      data-star-lightbox-image=""
                      draggable={false}
                      onClick={(event) => event.stopPropagation()}
                      onDoubleClick={(event) => {
                        event.stopPropagation();
                        toggleZoom();
                      }}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={endDrag}
                      onPointerCancel={endDrag}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.84 }}
                      animate={{ opacity: 1, scale: zoom, x: offset.x, y: offset.y }}
                      exit={
                        reduce
                          ? { opacity: 0, transition: REDUCED_FADE }
                          : { opacity: 0, scale: 0.92, transition: EASE_OUT_FAST }
                      }
                      transition={imageTransition}
                      style={{ touchAction: "none" }}
                      className="max-h-[calc(100dvh-11rem)] max-w-[calc(100vw-2rem)] select-none object-contain drop-shadow-[0_28px_48px_rgb(var(--star-shade-rgb)/0.45)] sm:max-w-[min(88vw,72rem)]"
                    />
                  </div>

                  <div
                    className="pointer-events-auto absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[var(--star-code-border)] bg-[color-mix(in_oklab,var(--star-code-bg)_86%,transparent)] p-1.5 shadow-[var(--star-shadow-float)] backdrop-blur-md"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <button
                      type="button"
                      aria-label="缩小"
                      onClick={() => zoomTo(zoom - ZOOM_STEP)}
                      className="inline-flex size-8 items-center justify-center rounded-full text-[var(--star-code-muted)] transition-[background-color,color,transform] duration-[var(--star-duration-fast)] hover:bg-[var(--star-code-highlight)] hover:text-[var(--star-code-fg)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-code-keyword)]"
                    >
                      <ZoomIcon type="out" />
                    </button>
                    <button
                      type="button"
                      aria-label="重置缩放"
                      onClick={() => zoomTo(1)}
                      className="inline-flex h-8 min-w-14 items-center justify-center gap-1 rounded-full px-2 text-star-xs font-medium tabular-nums text-[var(--star-code-fg)] transition-colors hover:bg-[var(--star-code-highlight)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-code-keyword)]"
                    >
                      <ZoomIcon type="reset" />
                      {Math.round(zoom * 100)}%
                    </button>
                    <button
                      type="button"
                      aria-label="放大"
                      onClick={() => zoomTo(zoom + ZOOM_STEP)}
                      className="inline-flex size-8 items-center justify-center rounded-full text-[var(--star-code-muted)] transition-[background-color,color,transform] duration-[var(--star-duration-fast)] hover:bg-[var(--star-code-highlight)] hover:text-[var(--star-code-fg)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-code-keyword)]"
                    >
                      <ZoomIcon type="in" />
                    </button>
                    {multiple ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="mx-1 h-4 w-px bg-[var(--star-code-border)]"
                        />
                        <span
                          aria-live="polite"
                          className="shrink-0 whitespace-nowrap px-1.5 text-star-xs font-medium tabular-nums text-[var(--star-code-muted)]"
                        >
                          {activeIndex + 1} / {items.length}
                        </span>
                      </>
                    ) : null}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </ScopedPortal>
        )
        : null}
    </>
  );
}


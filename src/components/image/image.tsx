"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { ScopedPortal } from "../portal";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { clamp } from "../../lib/math";
import { useBodyScrollLock } from "../../hooks/use-body-scroll-lock";
import { EASE_OUT_FAST, REDUCED_FADE, SPRING_POP, SPRING_SOFT } from "../../lib/motion";
import { CloseGlyph } from "../icon/glyphs";

/** 图片尺寸预设，或直接给 px 宽度 */
export type ImageSize = "xs" | "sm" | "md" | "lg" | "xl" | "full" | (number & {});

/** 灯箱中的一张图片 */
export interface ImageLightboxItem {
  /** 图片地址 */
  src: string;
  /** 替代文本，同时作为该图的名称 */
  alt: string;
  /** 该图独有的补充说明 */
  caption?: ReactNode;
}

/** 图片属性 */
export interface ImageProps {
  /** 地址 */
  src: string;
  /** 替代文本，同时作为灯箱的名称 */
  alt: string;
  /** 宽度；数字按 px，字符串可传任意 CSS 长度 */
  width?: number | string;
  /** 高度；数字按 px，字符串可传任意 CSS 长度 */
  height?: number | string;
  /** 常用宽度预设或任意 px 宽度；显式 width 时以 width 为准 */
  size?: ImageSize;
  /** 填充方式，默认 cover */
  fit?: "cover" | "contain";
  /** 点击放大预览，默认 false */
  preview?: boolean;
  /** 灯箱内说明文案，默认只显示 alt */
  previewCaption?: ReactNode;
  /** 多图预览集合；提供后灯箱可左右切换 */
  previewImages?: readonly ImageLightboxItem[];
  /** 在多图预览中的起始下标，默认 0 */
  previewIndex?: number;
  /** 圆角，默认跟随 `--star-radius-lg` */
  radius?: string;
  /** 外观：无边框 / 标准边框 / 印章式双层边 */
  variant?: "plain" | "frame" | "stamp";
  /** 宽高比，如 `16 / 9`；未给宽高时生效 */
  ratio?: string | number;
  /** 失败占位槽位 */
  fallback?: ReactNode;
  /** 悬停放大倍数，默认 1（不放大） */
  zoom?: number;
  /** 追加到图片节点的类名 */
  className?: string;
}

/** 灯箱属性 */
export interface ImageLightboxProps {
  /** 是否打开 */
  open: boolean;
  /** 开关回调 */
  onOpenChange: (open: boolean) => void;
  /** 单图地址；与 `images` 二选一 */
  src?: string;
  /** 单图说明与无障碍名称 */
  alt?: string;
  /** 单图补充说明 */
  caption?: ReactNode;
  /** 多图集合；优先于 `src`，传入后开启左右切换 */
  images?: readonly ImageLightboxItem[];
  /** 受控下标 */
  index?: number;
  /** 非受控初始下标，默认 0 */
  defaultIndex?: number;
  /** 切换图片回调 */
  onIndexChange?: (index: number) => void;
  /** 追加到灯箱根节点的类名 */
  className?: string;
}

const SIZE_CLASS: Record<ImageSize, string> = {
  xs: "w-24",
  sm: "w-32",
  md: "w-44",
  lg: "w-64",
  xl: "w-80",
  full: "w-full",
};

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

/**
 * 图片
 * 加载完成后淡入，失败时给出内置占位；`width` / `height` / `size` 均可调整缩略图尺寸。
 * 开启 `preview` 后点击进入新灯箱，支持缩放、拖拽与键盘关闭。
 * @param props 地址、尺寸、填充方式与预览开关
 * @returns 图片元素
 */
export function Image({
  src,
  alt,
  width,
  height,
  size,
  fit = "cover",
  preview = false,
  previewCaption,
  previewImages,
  previewIndex = 0,
  radius,
  variant = "frame",
  ratio,
  fallback,
  zoom = 1,
  className,
}: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  // 缓存命中的图片可能在 React 挂上 onLoad 之前就已经 complete，补一次状态检查
  useEffect(() => {
    const node = imageRef.current;
    if (node?.complete && node.naturalWidth > 0) setLoaded(true);
  }, [src]);

  const frameStyle = {
    width: width ?? (typeof size === "number" ? `${size}px` : undefined),
    height,
    maxWidth: "100%",
    aspectRatio: !width && !height ? ratio : undefined,
    borderRadius: radius ?? "var(--star-radius-lg)",
  };

  const media = failed ? (
    <span className="grid h-full w-full place-items-center bg-[var(--star-surface-2)] text-[var(--star-fg-3)]">
      {fallback ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="size-6"
        >
          <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
          <path d="m4 16 4.5-4.5 3.5 3.5 3-2.5L20 16" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  ) : (
    <>
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        data-star-motion=""
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={cn(
          "h-full w-full",
          fit === "cover" ? "object-cover" : "object-contain",
          "will-change-[opacity,scale]",
          "transition-[opacity,scale] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
          loaded ? "scale-100 opacity-100" : "scale-[1.02] opacity-0",
        )}
        style={{ "--star-image-zoom": zoom } as CSSProperties}
        draggable={false}
      />
      <span
        aria-hidden="true"
        data-star-skeleton=""
        data-star-motion=""
        data-animated={String(!loaded)}
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
          loaded ? "opacity-0" : "opacity-100",
        )}
      />
    </>
  );

  const frameClass = cn(
    "group/image relative overflow-hidden bg-[var(--star-surface-2)]",
    size && typeof size !== "number" && !width && SIZE_CLASS[size],
    variant === "plain" && "border-0 shadow-none",
    variant === "frame" && "border border-[var(--star-border)] shadow-[var(--star-shadow-card)]",
    variant === "stamp" &&
      "border-2 border-[var(--star-surface)] shadow-[0_0_0_1px_var(--star-border-strong),var(--star-shadow-card)]",
    zoom !== 1 && "hover:[&_img]:scale-[var(--star-image-zoom)]",
    className,
  );

  return (
    <>
      {preview ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`放大查看：${alt}`}
          aria-haspopup="dialog"
          data-star-image=""
          data-preview="true"
          data-variant={variant}
          style={frameStyle}
          className={cn(frameClass, "block cursor-zoom-in touch-manipulation")}
        >
          {media}
        </button>
      ) : failed ? (
        // 加载失败时没有 <img> 兜底语义，这里补一个可读的 img 角色
        <span
          style={frameStyle}
          data-star-image=""
          data-variant={variant}
          className={cn(frameClass, "block")}
          role="img"
          aria-label={alt}
        >
          {media}
        </span>
      ) : (
        <span style={frameStyle} data-star-image="" className={cn(frameClass, "block")}>
          {media}
        </span>
      )}

      {preview ? (
        <ImageLightbox
          open={open}
          onOpenChange={setOpen}
          src={src}
          alt={alt}
          caption={previewCaption}
          images={previewImages}
          defaultIndex={previewIndex}
        />
      ) : null}
    </>
  );
}

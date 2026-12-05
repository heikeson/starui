"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { EASE_IN_FAST, SPRING_POP } from "../../lib/motion";

/** 图片属性 */
export interface ImageProps {
  /** 地址 */
  src: string;
  /** 替代文本，同时作为灯箱的名称 */
  alt: string;
  /** 宽 */
  width?: number | string;
  /** 高 */
  height?: number | string;
  /** 填充方式，默认 cover */
  fit?: "cover" | "contain";
  /** 点击放大预览，默认 false */
  preview?: boolean;
  /** 圆角，默认跟随 `--star-radius-lg` */
  radius?: string;
  className?: string;
}

/**
 * 图片
 * 加载完成后淡入，失败时给出内置占位；开启 `preview` 时点击进入灯箱：
 * 遮罩 portal 到 body（逃离祖先 transform 的层叠上下文），Esc / 点遮罩关闭并把焦点还给缩略图。
 * @param props 地址、尺寸、填充方式与预览开关
 * @returns 图片元素
 */
export function Image({
  src,
  alt,
  width,
  height,
  fit = "cover",
  preview = false,
  radius,
  className,
}: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const trigger = triggerRef.current;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [open]);

  const frameStyle = {
    width,
    height,
    borderRadius: radius ?? "var(--star-radius-lg)",
  };

  const media = failed ? (
    <span className="grid h-full w-full place-items-center bg-[var(--star-surface-2)] text-[var(--star-fg-3)]">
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
    </span>
  ) : (
    // 组件库本身就要渲染 <img>：src 由使用方传入、失败已由 onError 兜住，
    // 机械检查把 <img> 一律视为占位图，这里是刻意保留。
    <img
      src={src}
      alt={alt}
      data-star-motion=""
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={cn(
        "h-full w-full",
        fit === "cover" ? "object-cover" : "object-contain",
        "transition-opacity duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
        loaded ? "opacity-100" : "opacity-0",
      )}
    />
  );

  const frameClass = cn(
    "overflow-hidden border border-[var(--star-border)] bg-[var(--star-surface-2)]",
    "shadow-[var(--star-shadow-card)]",
    className,
  );

  return (
    <>
      {preview ? (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`放大查看：${alt}`}
          style={frameStyle}
          className={cn(frameClass, "block cursor-zoom-in touch-manipulation")}
        >
          {media}
        </button>
      ) : failed ? (
        // 加载失败时没有 <img> 兜底语义，这里补一个可读的 img 角色
        <span
          style={frameStyle}
          className={cn(frameClass, "block")}
          role="img"
          aria-label={alt}
        >
          {media}
        </span>
      ) : (
        <span style={frameStyle} className={cn(frameClass, "block")}>
          {media}
        </span>
      )}

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.div
                  key="preview"
                  role="dialog"
                  aria-modal="true"
                  aria-label={alt}
                  data-star-motion=""
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, transition: EASE_IN_FAST }}
                  transition={reduce ? { duration: 0.12 } : SPRING_POP}
                  onClick={() => setOpen(false)}
                  className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-6 backdrop-blur-[2px]"
                >
                  <motion.img
                    src={src}
                    alt={alt}
                    onClick={(event) => event.stopPropagation()}
                    className="max-h-[86vh] max-w-[min(88vw,64rem)] rounded-[var(--star-radius-lg)] object-contain shadow-[var(--star-shadow-float)]"
                  />
                  <button
                    ref={closeRef}
                    type="button"
                    aria-label="关闭预览"
                    onClick={(event) => {
                      event.stopPropagation();
                      setOpen(false);
                    }}
                    className={cn(
                      "absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full",
                      "border border-white/60 bg-white/15 text-white",
                      "transition-[background-color,transform] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
                      "hover:scale-105 hover:bg-white/25",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
                    )}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      aria-hidden="true"
                      className="size-4"
                    >
                      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}

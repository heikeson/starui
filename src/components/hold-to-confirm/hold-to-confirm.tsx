"use client";

import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { cn } from "../../lib/cn";
import { customSizeStyle } from "../../lib/control-size";

const RADIUS = 9;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** 长按确认属性 */
export interface HoldToConfirmProps {
  /** 按满时长后触发 */
  onConfirm: () => void;
  /** 初始文案 */
  label?: string;
  /** 按住中的文案 */
  holdingLabel?: string;
  /** 完成瞬间的文案 */
  doneLabel?: string;
  /** 按住时长（毫秒），默认 1200 */
  duration?: number;
  /** 禁用 */
  disabled?: boolean;
  /** 形态 fill / ring；兼容旧版 primary / danger 语气值 */
  variant?: "fill" | "ring" | "primary" | "danger";
  /** 语气 */
  tone?: "primary" | "danger";
  /** 尺寸 */
  size?: "sm" | "md" | "lg" | number;
  /** 额外类名 */
  className?: string;
}

/**
 * 长按确认
 * 按住时环形进度增长，松手或移出即回弹；完成才触发一次 onConfirm。
 * 指针与键盘（空格/回车按住）都可用，是危险操作的防误触替代方案。
 * @param props 回调、文案、时长与语气
 * @returns 确认按钮
 */
export function HoldToConfirm({
  onConfirm,
  label = "按住确认",
  holdingLabel = "继续按住…",
  doneLabel = "已确认",
  duration = 1200,
  disabled = false,
  variant = "fill",
  tone,
  size = "md",
  className,
}: HoldToConfirmProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const hintId = useId();
  const frameRef = useRef<number | null>(null);
  const startRef = useRef(0);
  const confirmedRef = useRef(false);
  const doneTimerRef = useRef<number | null>(null);

  const reset = useCallback(() => {
    confirmedRef.current = false;
    startRef.current = 0;
    setProgress(0);
    setDone(false);
  }, []);

  const stop = useCallback(() => {
    if (confirmedRef.current) return;
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    startRef.current = 0;
    setProgress(0);
  }, []);

  const start = useCallback(() => {
    if (disabled || frameRef.current !== null || confirmedRef.current) return;

    startRef.current = performance.now();
    const tick = (now: number) => {
      const ratio = Math.min(1, (now - startRef.current) / Math.max(1, duration));
      setProgress(ratio);

      if (ratio < 1) {
        frameRef.current = window.requestAnimationFrame(tick);
        return;
      }

      frameRef.current = null;
      confirmedRef.current = true;
      setDone(true);
      onConfirm();

      doneTimerRef.current = window.setTimeout(() => {
        doneTimerRef.current = null;
        reset();
      }, 900);
    };

    frameRef.current = window.requestAnimationFrame(tick);
  }, [disabled, duration, onConfirm, reset]);

  // 卸载时清掉动画帧与复原计时器
  useEffect(
    () => () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      if (doneTimerRef.current !== null) window.clearTimeout(doneTimerRef.current);
    },
    [],
  );

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    // 指针捕获让手指移出按钮后仍能收到 pointerup；环境不支持时退化为普通按下
    event.currentTarget.setPointerCapture?.(event.pointerId);
    start();
  }

  const text = done ? doneLabel : progress > 0 ? holdingLabel : label;
  const appearance = variant === "ring" ? "ring" : "fill";
  const resolvedTone = tone ?? (variant === "danger" ? "danger" : "primary");
  const presetSize = typeof size === "number" ? "md" : size;
  const sizeClass =
    presetSize === "sm"
      ? "h-[var(--star-control-h-sm)] min-w-32 px-3 text-xs"
      : presetSize === "lg"
        ? "h-[var(--star-control-h-lg)] min-w-44 px-5 text-base"
        : "h-[var(--star-control-h-md)] min-w-36 px-4 text-sm";

  return (
    <>
      <button
        type="button"
        disabled={disabled}
        aria-describedby={hintId}
        aria-busy={done || undefined}
        data-state={done ? "done" : progress > 0 ? "holding" : "idle"}
        data-variant={appearance}
        data-tone={resolvedTone}
        data-size={String(size)}
        onPointerDown={handlePointerDown}
        onPointerUp={stop}
        onPointerCancel={stop}
        onPointerLeave={stop}
        onKeyDown={(event) => {
          if (event.key !== " " && event.key !== "Enter") return;
          // 阻止空格滚动页面与后续 click 再次触发
          event.preventDefault();
          if (event.repeat) return;
          start();
        }}
        onKeyUp={(event) => {
          if (event.key !== " " && event.key !== "Enter") return;
          event.preventDefault();
          stop();
        }}
        onBlur={stop}
        data-star-hold-to-confirm=""
        data-star-motion=""
        className={cn(
          "relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-[var(--star-radius-sm)]",
          "text-sm font-medium transition-[background-color,transform] duration-[var(--star-duration)] ease-[var(--star-ease)]",
          "motion-safe:active:scale-[0.99]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
          "disabled:pointer-events-none disabled:opacity-50",
          sizeClass,
          appearance === "fill" && resolvedTone === "danger"
            ? "bg-[var(--star-danger)] text-[var(--star-danger-fg)] hover:bg-[var(--star-danger-hover)]"
            : appearance === "fill"
              ? "bg-[var(--star-primary)] text-[var(--star-primary-fg)] hover:bg-[var(--star-primary-hover)]"
              : resolvedTone === "danger"
                ? "border border-[var(--star-danger)] bg-transparent text-[var(--star-danger)] hover:bg-[var(--star-danger-soft)]"
                : "border border-[var(--star-primary)] bg-transparent text-[var(--star-primary)] hover:bg-[var(--star-primary-soft)]",
          className,
        )}
        style={customSizeStyle(size)}
      >
        {appearance === "fill" ? (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-full origin-left bg-white/20"
            style={{ transform: `scaleX(${progress})` }}
          />
        ) : null}
        <span aria-hidden="true" className="relative inline-flex size-4 shrink-0 items-center justify-center">
          <svg viewBox="0 0 24 24" className="size-4 -rotate-90" data-star-motion="">
            <circle
              cx="12"
              cy="12"
              r={RADIUS}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeWidth="2.5"
            />
            <circle
              cx="12"
              cy="12"
              r={RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
            />
          </svg>
        </span>
        <span aria-live="polite" className="relative">{text}</span>
      </button>
      <span id={hintId} className="sr-only">
        按住 {(duration / 1000).toFixed(1)} 秒完成，提前松开会取消。
      </span>
    </>
  );
}

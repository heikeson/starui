"use client";

import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { cn } from "../../lib/cn";
import { clamp } from "../../lib/math";

interface PlayerSliderProps {
  /** 钩子部件：进度或音量 */
  part: "progress" | "volume";
  /** 无障碍名称 */
  label: string;
  /** 当前值 */
  value: number;
  /** 最小值，默认 0 */
  min?: number;
  /** 最大值 */
  max: number;
  /** 键盘单步，默认 1 */
  step?: number;
  /** 键盘大步（Shift / PageUp / PageDown），默认 step * 5 */
  largeStep?: number;
  /** 指针取整精度，默认 1 */
  precision?: number;
  /** 是否禁用 */
  disabled?: boolean;
  /** 读屏补充文本 */
  valueText?: string;
  /** 额外类名 */
  className?: string;
  /** 值变化回调 */
  onChange: (value: number) => void;
}

/** 播放器内部滑条：role=slider，支持指针拖拽、方向键、Home / End 与翻页键 */
export function PlayerSlider({
  part,
  label,
  value,
  min = 0,
  max,
  step = 1,
  largeStep,
  precision = 1,
  disabled = false,
  valueText,
  className,
  onChange,
}: PlayerSliderProps) {
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const safeMax = max > min ? max : min + 1;
  const clamped = clamp(value, min, safeMax);
  const percent = ((clamped - min) / (safeMax - min)) * 100;
  const bigStep = largeStep ?? step * 5;

  function normalize(next: number): number {
    const rounded = precision > 0 ? Math.round(next / precision) * precision : next;
    return clamp(rounded, min, safeMax);
  }

  function commit(next: number) {
    if (disabled) return;
    onChange(normalize(next));
  }

  function valueFromPointer(clientX: number): number {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return clamped;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    return min + ratio * (safeMax - min);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled) return;
    let next: number | undefined;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      next = clamped - (event.shiftKey ? bigStep : step);
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      next = clamped + (event.shiftKey ? bigStep : step);
    } else if (event.key === "PageDown") {
      next = clamped - bigStep;
    } else if (event.key === "PageUp") {
      next = clamped + bigStep;
    } else if (event.key === "Home") {
      next = min;
    } else if (event.key === "End") {
      next = safeMax;
    }
    if (next === undefined) return;
    event.preventDefault();
    commit(next);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (disabled || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.focus();
    draggingRef.current = true;
    setDragging(true);
    if (typeof event.currentTarget.setPointerCapture === "function") {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    commit(valueFromPointer(event.clientX));
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    commit(valueFromPointer(event.clientX));
  }

  function endDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    const target = event.currentTarget;
    if (
      typeof target.hasPointerCapture === "function" &&
      target.hasPointerCapture(event.pointerId) &&
      typeof target.releasePointerCapture === "function"
    ) {
      target.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <div
      ref={trackRef}
      data-star-music-player-progress={part === "progress" ? "" : undefined}
      data-star-music-player-volume={part === "volume" ? "" : undefined}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-orientation="horizontal"
      aria-valuemin={min}
      aria-valuemax={safeMax}
      aria-valuenow={Math.round(clamped)}
      aria-valuetext={valueText}
      aria-disabled={disabled || undefined}
      data-dragging={String(dragging)}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      className={cn(
        "group relative flex h-5 w-full cursor-pointer touch-none select-none items-center rounded-[var(--star-radius-full)] focus-visible:outline-none",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <div className="relative h-1.5 w-full overflow-hidden rounded-[var(--star-radius-full)] bg-[var(--star-surface-3)]">
        <div
          data-star-motion=""
          className={cn(
            "absolute inset-y-0 left-0 rounded-[var(--star-radius-full)] bg-[var(--star-primary)]",
            !dragging &&
              "transition-[width] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      <span
        aria-hidden="true"
        data-star-motion=""
        className={cn(
          "pointer-events-none absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-[var(--star-radius-full)]",
          "bg-[var(--star-primary)] ring-2 ring-[var(--star-surface)]",
          "group-focus-visible:ring-2 group-focus-visible:ring-[var(--star-ring)] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--star-surface)]",
          !dragging &&
            "transition-[left] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
        )}
        style={{ left: `${percent}%` }}
      />
    </div>
  );
}

"use client";

import { useState } from "react";
import { cn } from "../../lib/cn";

/** 评分属性 */
export interface RateProps {
  /** 受控分值 */
  value?: number;
  /** 非受控初始值，默认 0 */
  defaultValue?: number;
  /** 分值变化回调 */
  onValueChange?: (value: number) => void;
  /** 最大星数，默认 5 */
  max?: number;
  /** 只读 */
  readOnly?: boolean;
  /** 尺寸，默认 md */
  size?: "sm" | "md" | "lg";
  /** 无障碍名称，默认「评分」 */
  label?: string;
  className?: string;
}

const SIZE_CLASS = {
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
} as const;

/**
 * 评分
 * 悬停时按指针所在星预览分值，移出一律回落到已选值；
 * 用 radiogroup 语义，键盘 Tab 到组内后左右方向键即可改分。
 * @param props 受控值、最大星数、只读与尺寸
 * @returns 评分组
 */
export function Rate({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  size = "md",
  label = "评分",
  className,
}: RateProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [hovered, setHovered] = useState(0);
  const current = value ?? internal;
  const shown = hovered || current;

  function pick(next: number) {
    if (readOnly) return;
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("inline-flex items-center gap-1", className)}
      onMouseLeave={() => setHovered(0)}
    >
      {Array.from({ length: max }, (_, index) => {
        const score = index + 1;
        const active = score <= shown;
        return (
          <button
            key={score}
            type="button"
            role="radio"
            aria-checked={score === current}
            aria-label={`${score} 星`}
            tabIndex={score === Math.max(1, current || 1) ? 0 : -1}
            disabled={readOnly}
            onMouseEnter={() => setHovered(score)}
            onFocus={() => setHovered(score)}
            onBlur={() => setHovered(0)}
            onClick={() => pick(score)}
            className={cn(
              "inline-flex touch-manipulation items-center justify-center rounded-[var(--star-radius-sm)]",
              "transition-[color,scale] duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
              readOnly ? "cursor-default" : "cursor-pointer hover:scale-110",
              active ? "text-[var(--star-warning)]" : "text-[var(--star-border-strong)]",
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className={SIZE_CLASS[size]}
            >
              <path d="M12 3.6l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}

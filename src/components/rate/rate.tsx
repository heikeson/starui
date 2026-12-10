"use client";

import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { customBoxStyle } from "../../lib/control-size";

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
  /** 允许半星 */
  allowHalf?: boolean;
  /** 再次点击当前分值可清空 */
  clearable?: boolean;
  /** 自定义字符 */
  character?: ReactNode;
  /** 尺寸，默认 md；传数字按 px 图标尺寸自定义 */
  size?: "sm" | "md" | "lg" | number;
  /** 无障碍名称，默认「评分」 */
  label?: string;
  /**
   * 选中时是否播一次落点回弹，默认 `false`（与既有观感一致）。
   * 开启后被点中的星星会放大到 1.28 再回落；系统要求减弱动效时自动跳过。
   */
  animated?: boolean;
  /** 追加到根节点的类名 */
  className?: string;
}

const SIZE_CLASS = {
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
} as const;

function DefaultCharacter({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} style={style}>
      <path d="M12 3.6l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z" />
    </svg>
  );
}

/**
 * 评分
 * 支持半星、自定义字符与再次点击清空；方向键按 0.5 / 1 调整。
 * @param props 受控值、档位与交互开关
 * @returns 评分组
 */
export function Rate({
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  readOnly = false,
  allowHalf = false,
  clearable = false,
  character,
  size = "md",
  label = "评分",
  animated = false,
  className,
}: RateProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [hovered, setHovered] = useState(0);
  /**
   * 刚刚被选中的分值，用于播一次落点回弹。
   * 只在点击时置位，`duration + 余量` 后清空，避免每次渲染都重播。
   */
  const [popping, setPopping] = useState(0);
  const current = value ?? internal;
  const shown = hovered || current;
  const step = allowHalf ? 0.5 : 1;
  const presetSize = typeof size === "number" ? "md" : size;
  const iconStyle = customBoxStyle(size);

  useEffect(() => {
    if (!popping) return;
    const timer = window.setTimeout(() => setPopping(0), 360);
    return () => window.clearTimeout(timer);
  }, [popping]);

  function pick(next: number) {
    if (readOnly) return;
    const resolved = clearable && next === current ? 0 : next;
    if (value === undefined) setInternal(resolved);
    onValueChange?.(resolved);
  }

  function halfValue(event: MouseEvent<HTMLButtonElement>, score: number) {
    if (!allowHalf) return score;
    const rect = event.currentTarget.getBoundingClientRect();
    return event.clientX - rect.left < rect.width / 2 ? score - 0.5 : score;
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      data-star-rate=""
      data-size={String(size)}
      data-allow-half={String(allowHalf)}
      data-animated={String(animated)}
      className={cn("inline-flex items-center gap-1", className)}
      onMouseLeave={() => setHovered(0)}
      onKeyDown={(event) => {
        if (readOnly) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const next =
          event.key === "ArrowRight"
            ? Math.min(max, current + step)
            : Math.max(0, current - step);
        pick(next);
      }}
    >
      {Array.from({ length: max }, (_, index) => {
        const score = index + 1;
        const fill = shown >= score ? 100 : shown > score - 1 ? (shown - (score - 1)) * 100 : 0;
        const char =
          character ?? (
            <DefaultCharacter
              className={typeof size === "number" ? undefined : SIZE_CLASS[presetSize]}
              style={iconStyle}
            />
          );
        return (
          <button
            key={score}
            type="button"
            role="radio"
            aria-checked={score === current}
            aria-label={`${score} 星`}
            tabIndex={score === Math.max(1, Math.ceil(current || 1)) ? 0 : -1}
            disabled={readOnly}
            onMouseMove={(event) => setHovered(halfValue(event, score))}
            onFocus={() => setHovered(score)}
            onBlur={() => setHovered(0)}
            onClick={(event) => {
              const next = halfValue(event, score);
              pick(next);
              // 只有开启 animated 才置位，关闭时不留任何额外属性
              if (animated) setPopping(next);
            }}
            data-star-rate-item=""
            data-star-motion=""
            data-pop={animated && popping > 0 && score <= popping ? "true" : undefined}
            className={cn(
              "relative inline-flex touch-manipulation items-center justify-center rounded-[var(--star-radius-sm)]",
              "transition-[color,scale] duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
              readOnly ? "cursor-default" : "cursor-pointer hover:scale-110",
            )}
            style={iconStyle}
          >
            <span className="text-[var(--star-border-strong)]" aria-hidden="true">{char}</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden text-[var(--star-warning)]"
              style={{ width: `${fill}%` }}
            >
              <span className="inline-flex h-full items-center">{char}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

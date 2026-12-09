import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { customBoxStyle } from "../../lib/control-size";

/** 状态对勾属性 */
export interface SuccessCheckProps extends HTMLAttributes<HTMLSpanElement> {
  /** 尺寸，默认 md；传数字按 px 宽高自定义 */
  size?: "sm" | "md" | "lg" | number;
  /** 语气色，默认 success */
  tone?: "success" | "danger";
  /** 形态 */
  variant?: "check" | "cross" | "warning";
  /** 无障碍文案 / 可见标签 */
  label?: ReactNode;
  /** 显示 label */
  showLabel?: boolean;
  /** 是否播放描边动画，默认 true */
  animated?: boolean;
}

const SIZE_CLASS = {
  sm: "size-5",
  md: "size-6",
  lg: "size-8",
} as const;

/**
 * 状态对勾
 * 圆圈先缩放淡入，勾选路径再按 `stroke-dashoffset` 描出来；纯 SVG + CSS，
 * 失败态用 `tone="danger"` 换成错误色，形状不变。
 * @param props 尺寸、语气、无障碍文案与动画开关
 * @returns 图标元素
 */
export function SuccessCheck({
  className,
  size = "md",
  tone = "success",
  variant = "check",
  label = "操作成功",
  showLabel = false,
  animated = true,
  style,
  ...props
}: SuccessCheckProps) {
  const resolvedTone = variant === "check" ? tone : variant === "warning" ? "warning" : "danger";
  const ariaLabel = typeof label === "string" ? label : "状态";
  const presetSize = typeof size === "number" ? "md" : size;
  const icon = (
    <span
      role="img"
      aria-label={ariaLabel}
      data-star-success-check=""
      data-star-motion=""
      data-tone={resolvedTone}
      data-variant={variant}
      data-animated={String(animated)}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        resolvedTone === "success"
          ? "bg-[var(--star-success-soft)] text-[var(--star-success)]"
          : resolvedTone === "warning"
            ? "bg-[var(--star-warning-soft)] text-[var(--star-warning)]"
          : "bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
        SIZE_CLASS[presetSize],
        className,
      )}
      {...props}
      style={{ ...customBoxStyle(size), ...style }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        aria-hidden="true"
        className="size-3/5"
      >
        {variant === "check" ? (
          <path
            data-star-check-mark=""
            d="m4.5 12.5 4.5 4.5L19.5 6.5"
            pathLength={1}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : variant === "cross" ? (
          <path data-star-check-mark="" d="m6.5 6.5 11 11m0-11-11 11" pathLength={1} strokeLinecap="round" />
        ) : (
          <path data-star-check-mark="" d="M12 6.5v7.5M12 17.5h.01" pathLength={1} strokeLinecap="round" />
        )}
      </svg>
    </span>
  );
  if (!showLabel) return icon;
  return (
    <span className="inline-flex items-center gap-2 text-sm text-[var(--star-fg-2)]">
      {icon}
      <span>{label}</span>
    </span>
  );
}

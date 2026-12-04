import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 状态对勾属性 */
export interface SuccessCheckProps extends HTMLAttributes<HTMLSpanElement> {
  /** 尺寸，默认 md */
  size?: "sm" | "md" | "lg";
  /** 语气色，默认 success */
  tone?: "success" | "danger";
  /** 无障碍文案，默认「操作成功」 */
  label?: string;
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
  label = "操作成功",
  animated = true,
  ...props
}: SuccessCheckProps) {
  return (
    <span
      role="img"
      aria-label={label}
      data-star-success-check=""
      data-star-motion=""
      data-tone={tone}
      data-animated={String(animated)}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        tone === "success"
          ? "bg-[var(--star-success-soft)] text-[var(--star-success)]"
          : "bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
        SIZE_CLASS[size],
        className,
      )}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        aria-hidden="true"
        className="size-3/5"
      >
        <path
          data-star-check-mark=""
          d="m4.5 12.5 4.5 4.5L19.5 6.5"
          pathLength={1}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 图标尺寸 */
export type IconSize = 14 | 16 | 18 | 20 | 24;

/** 图标语气 */
export type IconTone = "current" | "primary" | "muted" | "danger" | "info";

/** 图标属性 */
export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  /** 尺寸，默认 16 */
  size?: IconSize;
  /** 线宽，默认 1.8 */
  strokeWidth?: 1.5 | 1.8 | 2;
  /** 语气色 */
  tone?: IconTone;
  /** 旋转 */
  spin?: boolean;
  /** 无障碍名称；不传时视为装饰图标 */
  label?: string;
  /** SVG 内容 */
  children: ReactNode;
}

const TONE_CLASS: Record<IconTone, string> = {
  current: "text-current",
  primary: "text-[var(--star-primary)]",
  muted: "text-[var(--star-fg-3)]",
  danger: "text-[var(--star-danger)]",
  info: "text-[var(--star-info)]",
};

/**
 * 图标
 * 统一 SVG 尺寸、线宽、颜色与旋转；只接受路径内容，不绑定图标库。
 * @param props 尺寸、线宽、语气与 SVG 内容
 * @returns 图标元素
 */
export function Icon({
  className,
  size = 16,
  strokeWidth = 1.8,
  tone = "current",
  spin = false,
  label,
  children,
  ...props
}: IconProps) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-star-icon=""
      data-star-motion=""
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        spin && "animate-spin",
        TONE_CLASS[tone],
        className,
      )}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </span>
  );
}

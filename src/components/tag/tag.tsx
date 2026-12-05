import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 标签语气 */
export type TagTone = "neutral" | "primary" | "success" | "warning" | "danger";

/** 标签属性 */
export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** 语气色，默认 neutral */
  tone?: TagTone;
  /** 尺寸，默认 md */
  size?: "sm" | "md";
  /** 可关闭：右侧出现 × */
  closable?: boolean;
  /** 点击关闭回调 */
  onClose?: () => void;
}

const TONE_CLASS: Record<TagTone, string> = {
  neutral: "border-[var(--star-border)] bg-[var(--star-surface-2)] text-[var(--star-fg-2)]",
  primary: "border-[var(--star-primary)] bg-[var(--star-primary-soft)] text-[var(--star-primary)]",
  success: "border-[var(--star-success)] bg-[var(--star-success-soft)] text-[var(--star-success)]",
  warning: "border-[var(--star-warning)] bg-[var(--star-warning-soft)] text-[var(--star-warning)]",
  danger: "border-[var(--star-danger)] bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
};

/**
 * 标签
 * 胶囊形、带描边与语气底色；`closable` 时右侧出现关闭按钮，
 * 关闭按钮单独带 `aria-label`，不会打断标签本身的读屏播报。
 * @param props 语气、尺寸、可关闭与原生 span 属性
 * @returns 标签元素
 */
export function Tag({
  className,
  tone = "neutral",
  size = "md",
  closable = false,
  onClose,
  children,
  ...props
}: TagProps) {
  return (
    <span
      data-star-motion=""
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-[var(--star-radius-full)] border font-medium",
        "transition-[background-color,border-color,color] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        size === "sm" ? "h-5 px-2 text-[11px]" : "h-6 px-2.5 text-xs",
        TONE_CLASS[tone],
        className,
      )}
      {...props}
    >
      {children}
      {closable ? (
        <button
          type="button"
          aria-label="移除"
          onClick={onClose}
          className={cn(
            "-mr-1 inline-flex size-4 touch-manipulation items-center justify-center rounded-full",
            "opacity-70 transition-[opacity,background-color] hover:bg-black/10 hover:opacity-100",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
            className="size-2.5"
          >
            <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
      ) : null}
    </span>
  );
}

import type { LabelHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 标签属性 */
export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** 尺寸：预设档位或任意 px 字号，默认 md */
  size?: "sm" | "md" | number;
  /** 显示「可选」标记 */
  optional?: boolean;
  /** 语气 */
  tone?: "default" | "muted" | "danger";
}

/**
 * 表单标签
 * 只负责字重、字号与颜色；与控件的关联靠 htmlFor。
 * @param props 原生 label 属性与尺寸、语气
 * @returns label 元素
 */
export function Label({
  className,
  size = "md",
  optional = false,
  tone = "default",
  children,
  style,
  ...props
}: LabelProps) {
  return (
    <label
      data-star-label=""
      data-size={String(size)}
      data-tone={tone}
      style={typeof size === "number" ? { fontSize: `${size}px`, ...style } : style}
      className={cn(
        "inline-flex items-center gap-1 font-medium",
        size === "sm" ? "text-star-xs" : size === "md" ? "text-xs" : undefined,
        tone === "default" && "text-[var(--star-fg-2)]",
        tone === "muted" && "text-[var(--star-fg-3)]",
        tone === "danger" && "text-[var(--star-danger)]",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-60",
        className,
      )}
      {...props}
    >
      {children}
      {optional ? <span className="font-normal text-[var(--star-fg-3)]">可选</span> : null}
    </label>
  );
}

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 分隔线属性 */
export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** 方向：水平占满整行，垂直撑满父级高度 */
  orientation?: "horizontal" | "vertical";
  /** 线型 */
  variant?: "solid" | "dashed";
  /** 尺寸：细 / 标准 */
  size?: "sm" | "md";
  /** 水平分隔线中央文案 */
  label?: ReactNode;
}

/**
 * 分隔线
 * @param props 方向、线型、尺寸与标签
 * @returns 分隔线元素
 */
export function Separator({
  className,
  orientation = "horizontal",
  variant = "solid",
  size = "sm",
  label,
  children,
  ...props
}: SeparatorProps) {
  const lineClass = cn(
    variant === "dashed" ? "border-dashed" : "border-solid",
    size === "sm" ? "border-[0.5px]" : "border",
    "border-[var(--star-border)]",
  );
  const text = label ?? children;

  if (orientation === "horizontal" && text) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        data-star-separator=""
        data-variant={variant}
        data-size={size}
        className={cn("flex w-full items-center gap-3 text-xs text-[var(--star-fg-3)]", className)}
        {...props}
      >
        <span aria-hidden="true" className={cn("min-w-4 flex-1 border-t", lineClass)} />
        <span className="shrink-0">{text}</span>
        <span aria-hidden="true" className={cn("min-w-4 flex-1 border-t", lineClass)} />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation={orientation}
      data-star-separator=""
      data-variant={variant}
      data-size={size}
      className={cn(
        orientation === "horizontal"
          ? cn("w-full border-t", lineClass)
          : cn("h-full border-l", lineClass),
        className,
      )}
      {...props}
    />
  );
}

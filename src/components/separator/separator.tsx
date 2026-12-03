import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 分隔线属性 */
export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** 方向：水平占满整行，垂直撑满父级高度 */
  orientation?: "horizontal" | "vertical";
}

/**
 * 分隔线
 * @param props 方向与原生 div 属性
 * @returns 分隔线元素
 */
export function Separator({ className, orientation = "horizontal", ...props }: SeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        "bg-[var(--star-border)]",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
      {...props}
    />
  );
}

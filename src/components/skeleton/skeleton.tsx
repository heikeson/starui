import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 骨架屏属性 */
export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** 圆角形态 */
  shape?: "block" | "text" | "circle";
}

const SHAPE_CLASS = {
  block: "rounded-[var(--star-radius-sm)]",
  text: "rounded-[4px]",
  circle: "rounded-[var(--star-radius-full)]",
} as const;

/**
 * 骨架占位
 * @param props 形态与原生 div 属性
 * @returns 占位元素
 */
export function Skeleton({ className, shape = "block", ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse bg-[var(--star-surface-2)]", SHAPE_CLASS[shape], className)}
      data-star-motion=""
      {...props}
    />
  );
}

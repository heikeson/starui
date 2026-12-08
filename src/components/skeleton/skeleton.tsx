import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 骨架形态 */
export type SkeletonVariant = "text" | "circular" | "rectangular" | "rounded";

/** 骨架屏属性 */
export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** 形态，默认 rounded */
  variant?: SkeletonVariant;
  /** 兼容旧版形态命名 */
  shape?: "block" | "text" | "circle";
  /** 重复数量，默认 1 */
  count?: number;
  /** 宽度覆盖 */
  width?: string | number;
  /** 高度覆盖 */
  height?: string | number;
  /** 是否播放流光动画，默认 true */
  animated?: boolean;
}

const VARIANT_CLASS: Record<SkeletonVariant, string> = {
  text: "h-3 rounded-[var(--star-radius-xs)]",
  circular: "rounded-[var(--star-radius-full)]",
  rectangular: "rounded-none",
  rounded: "rounded-[var(--star-radius-sm)]",
};

const SHAPE_VARIANT: Record<NonNullable<SkeletonProps["shape"]>, SkeletonVariant> = {
  block: "rounded",
  text: "text",
  circle: "circular",
};

/**
 * 骨架占位
 * 四种形态、可重复与宽高覆盖；只做视觉占位，不进入无障碍树。
 * @param props 形态、尺寸与动画开关
 * @returns 占位元素
 */
export function Skeleton({
  className,
  variant,
  shape,
  count = 1,
  width,
  height,
  animated = true,
  style,
  ...props
}: SkeletonProps) {
  const resolved = variant ?? (shape ? SHAPE_VARIANT[shape] : "rounded");
  const sizeStyle = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
    ...style,
  } as CSSProperties;

  return (
    <>
      {Array.from({ length: Math.max(1, count) }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          data-star-skeleton=""
          data-star-motion=""
          data-animated={String(animated)}
          data-variant={resolved}
          className={cn(
            "bg-[var(--star-surface-2)]",
            VARIANT_CLASS[resolved],
            resolved === "circular" && !height && !width && "size-10",
            className,
          )}
          style={sizeStyle}
          {...props}
        />
      ))}
    </>
  );
}

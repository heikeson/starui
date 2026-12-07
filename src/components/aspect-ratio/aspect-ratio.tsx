"use client";

import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

/** 比率圆角 */
export type AspectRatioRadius = "none" | "sm" | "md" | "lg" | "full" | (string & {});

const RADIUS_VALUE: Record<"none" | "sm" | "md" | "lg" | "full", string> = {
  none: "0px",
  sm: "var(--star-radius-sm)",
  md: "var(--star-radius-md)",
  lg: "var(--star-radius-lg)",
  full: "var(--star-radius-full)",
};

/** 宽高比容器属性 */
export interface AspectRatioProps extends HTMLAttributes<HTMLDivElement> {
  /** 宽 / 高；数字直接作为比例，也可传 "16 / 9"，默认 1 */
  ratio?: number | string;
  /** 圆角；默认无 */
  radius?: AspectRatioRadius;
  /** 最大高度 */
  maxHeight?: string;
  /** 最小高度 */
  minHeight?: string;
  /** 裁剪溢出的内容，默认 true */
  clip?: boolean;
  /** 子元素 */
  children?: ReactNode;
}

/**
 * 宽高比容器
 * 只约束比例与裁切，不假设子元素类型；适合图片、视频、骨架和空状态。
 * @param props 比例、圆角、高度约束与原生 div 属性
 * @returns 比例容器
 */
export const AspectRatio = forwardRef<HTMLDivElement, AspectRatioProps>(function AspectRatio(
  {
    className,
    ratio = 1,
    radius,
    maxHeight,
    minHeight,
    clip = true,
    style,
    children,
    ...props
  },
  ref,
) {
  const ratioValue = typeof ratio === "number" ? Math.max(ratio, 0.01) : ratio;

  return (
    <div
      ref={ref}
      data-star-aspect-ratio=""
      data-clip={String(clip)}
      style={
        {
          aspectRatio: ratioValue,
          maxHeight,
          minHeight,
          ...(radius
            ? { borderRadius: RADIUS_VALUE[radius as keyof typeof RADIUS_VALUE] ?? radius }
            : null),
          ...style,
        } as CSSProperties
      }
      className={cn("relative w-full min-w-0", clip && "overflow-hidden", className)}
      {...props}
    >
      {children}
    </div>
  );
});

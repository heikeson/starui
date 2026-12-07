"use client";

import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

/** 排列方向 */
export type StackDirection = "row" | "column" | "row-reverse" | "column-reverse";

/** 间距档位 */
export type StackGap = "none" | "xs" | "sm" | "md" | "lg" | "xl" | (string & {});

/** 交叉轴对齐 */
export type StackAlign = "start" | "center" | "end" | "stretch" | "baseline";

/** 主轴分布 */
export type StackJustify = "start" | "center" | "end" | "between" | "around" | "evenly";

/** 可渲染元素 */
export type StackElement = "div" | "section" | "nav" | "main" | "aside";

const GAP_VALUE: Record<"none" | "xs" | "sm" | "md" | "lg" | "xl", string> = {
  none: "0px",
  xs: "var(--star-space-1)",
  sm: "var(--star-space-2)",
  md: "var(--star-space-4)",
  lg: "var(--star-space-6)",
  xl: "var(--star-space-8)",
};

const DIRECTION_CLASS: Record<StackDirection, string> = {
  row: "flex-row",
  column: "flex-col",
  "row-reverse": "flex-row-reverse",
  "column-reverse": "flex-col-reverse",
};

const ALIGN_CLASS: Record<StackAlign, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
};

const JUSTIFY_CLASS: Record<StackJustify, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
};

/** 堆叠布局属性 */
export interface StackProps extends HTMLAttributes<HTMLElement> {
  /** 排列方向，默认 column */
  direction?: StackDirection;
  /** 间距，默认 md */
  gap?: StackGap;
  /** 交叉轴对齐，默认 stretch */
  align?: StackAlign;
  /** 主轴分布，默认 start */
  justify?: StackJustify;
  /** 允许换行 */
  wrap?: boolean;
  /** 使用 inline-flex */
  inline?: boolean;
  /** 撑满容器宽度 */
  fullWidth?: boolean;
  /** 渲染元素，默认 div */
  as?: StackElement;
  /** 子元素 */
  children?: ReactNode;
}

/**
 * 堆叠布局
 * 用统一的间距令牌做一维 flex 排列；任意间距值原样写入 style，便于局部精细控制。
 * @param props 方向、间距、对齐与渲染元素
 * @returns 布局容器
 */
export const Stack = forwardRef<HTMLElement, StackProps>(function Stack(
  {
    className,
    direction = "column",
    gap = "md",
    align = "stretch",
    justify = "start",
    wrap = false,
    inline = false,
    fullWidth = false,
    as: Tag = "div",
    style,
    children,
    ...props
  },
  ref,
) {
  const resolvedGap = GAP_VALUE[gap as keyof typeof GAP_VALUE] ?? gap;

  return (
    <Tag
      ref={ref as never}
      data-star-stack=""
      data-direction={direction}
      data-gap={String(gap)}
      className={cn(
        inline ? "inline-flex" : "flex",
        DIRECTION_CLASS[direction],
        ALIGN_CLASS[align],
        JUSTIFY_CLASS[justify],
        wrap && "flex-wrap",
        fullWidth && "w-full",
        className,
      )}
      style={{ gap: resolvedGap, ...style } as CSSProperties}
      {...props}
    >
      {children}
    </Tag>
  );
});

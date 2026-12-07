"use client";

import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

/** 网格交叉轴对齐 */
export type GridAlign = "start" | "center" | "end" | "stretch";

/** 网格元素 */
export type GridElement = "div" | "section" | "ul" | "main";

const ALIGN_CLASS: Record<GridAlign, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

/** 网格属性 */
export interface GridProps extends HTMLAttributes<HTMLElement> {
  /** 固定列数，默认 2，范围 1–12 */
  columns?: number;
  /** 自动铺满的最小列宽；传了以后优先于 columns */
  minColumnWidth?: string;
  /** 行列间距，默认 md */
  gap?: string;
  /** 交叉轴对齐，默认 stretch */
  align?: GridAlign;
  /** 允许密集回填空位 */
  dense?: boolean;
  /** 渲染元素，默认 div */
  as?: GridElement;
  /** 子元素 */
  children?: ReactNode;
}

/**
 * 网格布局
 * columns 用固定列数，minColumnWidth 用 auto-fit；窄屏可继续用 className 覆盖响应式列数。
 * @param props 列数、最小列宽、间距与渲染元素
 * @returns 网格容器
 */
export const Grid = forwardRef<HTMLElement, GridProps>(function Grid(
  {
    className,
    columns = 2,
    minColumnWidth,
    gap = "var(--star-space-4)",
    align = "stretch",
    dense = false,
    as: Tag = "div",
    style,
    children,
    ...props
  },
  ref,
) {
  const safeColumns = Math.min(12, Math.max(1, Math.round(columns)));
  const track = minColumnWidth
    ? `repeat(auto-fit,minmax(min(${minColumnWidth},100%),1fr))`
    : `repeat(${safeColumns},minmax(0,1fr))`;

  return (
    <Tag
      ref={ref as never}
      data-star-grid=""
      data-columns={safeColumns}
      data-dense={String(dense)}
      className={cn("grid min-w-0", ALIGN_CLASS[align], dense && "grid-flow-dense", className)}
      style={
        {
          gridTemplateColumns: track,
          gap,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {children}
    </Tag>
  );
});

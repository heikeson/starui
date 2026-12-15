"use client";

import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { isCustomSize } from "../../lib/control-size";

/** 工具栏方向 */
export type ToolbarOrientation = "horizontal" | "vertical";

/** 工具栏尺寸：预设档位或任意 px 字号 */
export type ToolbarSize = "sm" | "md" | "lg" | number;

/** 工具栏外观 */
export type ToolbarVariant = "plain" | "soft" | "surface";


/** 工具栏属性 */
export interface ToolbarProps extends HTMLAttributes<HTMLDivElement> {
  /** 方向，默认 horizontal */
  orientation?: ToolbarOrientation;
  /** 尺寸：预设档位或任意 px 字号，默认 md */
  size?: ToolbarSize;
  /** 外观，默认 plain */
  variant?: ToolbarVariant;
  /** 吸顶 */
  sticky?: boolean;
  /** 空间不足时换行；与 scrollable 同时开启时以 wrap 优先 */
  wrap?: boolean;
  /** 单行时允许滚动，默认 true */
  scrollable?: boolean;
  /** 无障碍名称 */
  label?: string;
  /** 工具栏项目 */
  children?: ReactNode;
}

const SIZE_CLASS: Record<Exclude<ToolbarSize, number>, string> = {
  sm: "gap-1 text-xs",
  md: "gap-1.5 text-sm",
  lg: "gap-2.5 text-base",
};

const VARIANT_CLASS: Record<ToolbarVariant, string> = {
  plain: "bg-transparent",
  soft: "border border-transparent bg-[var(--star-surface-2)]",
  surface:
    "border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
};

/**
 * 工具栏
 * 横向单行时用横向滚动，纵向时用纵向滚动；没有空间压力时也可以换行。
 * 自身不强制按钮尺寸，方便混排按钮、选择器、输入框与分隔线。
 * @param props 方向、尺寸、外观、吸顶与滚动选项
 * @returns toolbar 元素
 */
export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(function Toolbar(
  {
    className,
    orientation = "horizontal",
    size = "md",
    variant = "plain",
    sticky = false,
    wrap = false,
    scrollable = true,
    label = "工具栏",
    children,
    style,
    ...props
  },
  ref,
) {
  const horizontal = orientation === "horizontal";
  const preset = typeof size === "number" ? undefined : size;
  const sizeStyle = isCustomSize(size)
    ? { fontSize: `${size}px`, gap: `${Math.max(2, Math.round(size * 0.18))}px` }
    : undefined;

  return (
    <div
      ref={ref}
      role="toolbar"
      aria-label={label}
      aria-orientation={orientation}
      data-star-toolbar=""
      data-star-toolbar-inner=""
      data-orientation={orientation}
      data-size={size}
      data-variant={variant}
      data-star-scroll={scrollable && !wrap ? "" : undefined}
      className={cn(
        "flex min-w-0 items-center rounded-[var(--star-radius-md)] p-1.5",
        horizontal ? "flex-row" : "flex-col items-stretch",
        !wrap && horizontal && "overflow-x-auto overflow-y-clip",
        !wrap && !horizontal && "overflow-y-auto overflow-x-clip",
        wrap && "flex-wrap",
        preset && SIZE_CLASS[preset],
        VARIANT_CLASS[variant],
        sticky && "sticky top-0 z-[var(--star-z-sticky)] backdrop-blur-[12px]",
        className,
      )}
      style={{ ...sizeStyle, ...style }}
      {...props}
    >
      {children}
    </div>
  );
});

import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 滚动区域属性 */
export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** 滚动方向，默认 vertical */
  orientation?: "vertical" | "horizontal" | "both";
  /**
   * 固定高度。不传时高度自动：内容多高容器多高，超过 `maxHeight` 才出现纵向滚动条。
   */
  height?: string;
  /** 最大高度，常用 `min(60vh, 24rem)` 这类写法；只封顶，不改变自动高度 */
  maxHeight?: string;
  /** 是否阻止滚动链传到外层（`overscroll-contain`），默认 false */
  contain?: boolean;
  /** 滚动条尺寸，默认 default */
  size?: "thin" | "default";
  /** 边缘渐隐 */
  fade?: boolean;
}

const OVERFLOW_CLASS = {
  vertical: "overflow-y-auto overflow-x-hidden",
  // clip 让纵向滚轮直接交给外层，避免横向容器锁住纵向手势
  horizontal: "overflow-x-auto overflow-y-clip",
  both: "overflow-auto",
} as const;

/**
 * 滚动区域
 * 把原生滚动容器的滚动条换成库的细圆角样式（`data-star-scroll`），不接管滚动本身。
 * 默认允许滚动链：内层没有可滚动内容时由浏览器原生带动外层；
 * 需要锁住外层时再显式传 `contain`。
 * @param props 方向、最大高度与原生 div 属性
 * @returns 滚动容器
 */
export function ScrollArea({
  className,
  orientation = "vertical",
  height,
  maxHeight,
  contain = false,
  size = "default",
  fade = false,
  style,
  ...props
}: ScrollAreaProps) {
  const fadeMask =
    orientation === "horizontal"
      ? "linear-gradient(to right, transparent, black 4%, black 96%, transparent)"
      : orientation === "both"
        ? "linear-gradient(to right, transparent, black 4%, black 96%, transparent), linear-gradient(to bottom, transparent, black 4%, black 96%, transparent)"
        : "linear-gradient(to bottom, transparent, black 4%, black 96%, transparent)";

  return (
    <div
      data-star-scroll=""
      data-star-scroll-area=""
      data-orientation={orientation}
      data-size={size}
      data-fade={String(fade)}
      className={cn(
        OVERFLOW_CLASS[orientation],
        contain && "overscroll-contain",
        orientation !== "vertical" &&
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        className,
      )}
      tabIndex={props.tabIndex ?? (orientation === "vertical" ? undefined : 0)}
      style={
        {
          maxHeight,
          height,
          "--star-scrollbar-size": size === "thin" ? "6px" : "10px",
          ...(fade
            ? {
                maskImage: fadeMask,
                ...(orientation === "both"
                  ? { maskComposite: "intersect" as const, WebkitMaskComposite: "source-in" as const }
                  : null),
              }
            : null),
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  );
}

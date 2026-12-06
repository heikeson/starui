import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 滚动区域属性 */
export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** 滚动方向，默认 vertical */
  orientation?: "vertical" | "horizontal" | "both";
  /** 最大高度，常用 `min(60vh, 24rem)` 这类写法 */
  maxHeight?: string;
  /** 是否保留滚动惯性到最后（`overscroll-contain`），默认 true */
  contain?: boolean;
  /** 滚动条尺寸，默认 default */
  size?: "thin" | "default";
  /** 边缘渐隐 */
  fade?: boolean;
}

const OVERFLOW_CLASS = {
  vertical: "overflow-y-auto overflow-x-hidden",
  horizontal: "overflow-x-auto overflow-y-hidden",
  both: "overflow-auto",
} as const;

/**
 * 滚动区域
 * 只负责两件事：把原生滚动容器的滚动条换成库的细圆角样式（`data-star-scroll`），
 * 以及把滚动惯性限制在容器内（`overscroll-contain`），不接管滚动本身——
 * 因此滚动性能、键盘、触屏惯性都和浏览器原生一致。
 * @param props 方向、最大高度与原生 div 属性
 * @returns 滚动容器
 */
export function ScrollArea({
  className,
  orientation = "vertical",
  maxHeight,
  contain = true,
  size = "default",
  fade = false,
  style,
  ...props
}: ScrollAreaProps) {
  return (
    <div
      data-star-scroll=""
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
          "--star-scrollbar-size": size === "thin" ? "6px" : "10px",
          ...(fade
            ? {
                maskImage:
                  orientation === "horizontal"
                    ? "linear-gradient(to right, transparent, black 4%, black 96%, transparent)"
                    : "linear-gradient(to bottom, transparent, black 4%, black 96%, transparent)",
              }
            : null),
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  );
}

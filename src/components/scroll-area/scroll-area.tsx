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
  style,
  ...props
}: ScrollAreaProps) {
  return (
    <div
      data-star-scroll=""
      className={cn(
        OVERFLOW_CLASS[orientation],
        contain && "overscroll-contain",
        className,
      )}
      style={{ maxHeight, ...style } as CSSProperties}
      {...props}
    />
  );
}

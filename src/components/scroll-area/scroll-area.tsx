import { useEffect, useRef, type CSSProperties, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { attachVerticalWheelChain } from "../../lib/scroll";

/** 滚动区域属性 */
export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** 滚动方向，默认 vertical */
  orientation?: "vertical" | "horizontal" | "both";
  /** 最大高度，常用 `min(60vh, 24rem)` 这类写法 */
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
  horizontal: "overflow-x-auto overflow-y-hidden",
  both: "overflow-auto",
} as const;

/**
 * 滚动区域
 * 把原生滚动容器的滚动条换成库的细圆角样式（`data-star-scroll`），不接管滚动本身。
 * 默认允许滚动链：内层没有可滚动内容时，滚轮继续带动外层页面；
 * 需要锁住外层时再显式传 `contain`。
 * @param props 方向、最大高度与原生 div 属性
 * @returns 滚动容器
 */
export function ScrollArea({
  className,
  orientation = "vertical",
  maxHeight,
  contain = false,
  size = "default",
  fade = false,
  style,
  ...props
}: ScrollAreaProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (orientation === "vertical") return;
    return attachVerticalWheelChain(scrollRef.current);
  }, [orientation]);

  const fadeMask =
    orientation === "horizontal"
      ? "linear-gradient(to right, transparent, black 4%, black 96%, transparent)"
      : orientation === "both"
        ? "linear-gradient(to right, transparent, black 4%, black 96%, transparent), linear-gradient(to bottom, transparent, black 4%, black 96%, transparent)"
        : "linear-gradient(to bottom, transparent, black 4%, black 96%, transparent)";

  return (
    <div
      ref={scrollRef}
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

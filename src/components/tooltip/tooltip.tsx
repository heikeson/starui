import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

const SIDE_CLASS = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
} as const;

/** 提示属性（省略原生 content，避免与 ReactNode 类型冲突） */
export interface TooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, "content"> {
  /** 提示内容 */
  content: ReactNode;
  /** 出现方向 */
  side?: keyof typeof SIDE_CLASS;
}

/**
 * 轻量提示
 * 纯 CSS 驱动（hover + focus-within），不占 JS 状态；因此只作补充说明，
 * 不能替代控件本身的可访问名称。触屏无 hover，重要信息请写进正文。
 * @param props 提示内容、方向与原生 span 属性
 * @returns 包裹元素
 */
export function Tooltip({ className, content, side = "top", children, ...props }: TooltipProps) {
  return (
    <span className={cn("group relative inline-flex", className)} {...props}>
      {children}
      <span
        role="tooltip"
        data-star-motion=""
        className={cn(
          "pointer-events-none absolute z-20 w-max max-w-56 rounded-[6px] px-2 py-1",
          "bg-[var(--star-fg)] text-xs text-[var(--star-bg)] shadow-sm",
          "opacity-0 transition-opacity duration-[var(--star-duration)] ease-[var(--star-ease)]",
          "group-hover:opacity-100 group-focus-within:opacity-100",
          SIDE_CLASS[side],
        )}
      >
        {content}
      </span>
    </span>
  );
}

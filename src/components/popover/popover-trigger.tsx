"use client";

import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { usePopover } from "./popover-context";

/** 气泡触发器属性 */
export type PopoverTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /**
   * 触发器外观：默认内置按钮样式（描边 + hover 底色）；
   * `bare` 去掉边框 / 圆角 / 底色 / 字重，只保留点击与无障碍语义，外观交给宿主 className（如页眉导航项）。
   */
  variant?: "default" | "bare";
};

/**
 * 气泡触发器
 * @param props 原生按钮属性
 * @returns 触发按钮
 */
export function PopoverTrigger({ className, variant = "default", onClick, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props }: PopoverTriggerProps) {
  const { open, setOpen, triggerId, contentId, trigger } = usePopover();

  return (
    <button
      id={triggerId}
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={open ? contentId : undefined}
      data-state={open ? "open" : "closed"}
      data-star-motion=""
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && trigger === "click") setOpen(!open);
      }}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        if (trigger === "hover") setOpen(true);
      }}
      onMouseLeave={(event) => {
        onMouseLeave?.(event);
        if (trigger === "hover") setOpen(false);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        if (trigger === "focus") setOpen(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        if (trigger !== "focus") return;
        // 面板打开时会把焦点移入内容，这一下 blur 不能当成「用户离开」；
        // 焦点真正移出内容（且不是回到触发器）时才关闭
        const next = event.relatedTarget as Node | null;
        if (next && contentId && document.getElementById(contentId)?.contains(next)) return;
        setOpen(false);
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 text-sm",
        variant === "default"
          ? [
              "h-[var(--star-control-h-md)] rounded-[var(--star-radius-sm)] px-3 font-medium",
              "border border-[var(--star-border-strong)] text-[var(--star-fg)]",
              "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-surface-2)]",
            ]
          : "bg-transparent",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        className,
      )}
      {...props}
    />
  );
}


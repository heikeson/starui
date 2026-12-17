"use client";

import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { cn } from "../../lib/cn";

const SIDE_CLASS = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
} as const;

/** 四个方向统一从贴近触发器的一侧探出，再落到与触发器相距 8px 的最终位置 */
const SIDE_OFFSET = {
  top: "translate-y-1",
  bottom: "-translate-y-1",
  left: "translate-x-1",
  right: "-translate-x-1",
} as const;

/** 提示属性（省略原生 content，避免与 ReactNode 类型冲突） */
export interface TooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, "content"> {
  /** 提示内容 */
  content: ReactNode;
  /** 出现方向 */
  side?: keyof typeof SIDE_CLASS;
  /** 外观 */
  variant?: "dark" | "light";
  /** 箭头 */
  arrow?: boolean;
  /** 最大宽度，默认 14rem */
  maxWidth?: string;
  /** 触发方式，默认 hover */
  trigger?: "hover" | "focus" | "click";
  /** 触摸后提示保留时长（ms），默认 1400；仅 trigger="hover" 时生效 */
  touchHold?: number;
}

/**
 * 轻量提示
 * hover / focus 由指针与焦点驱动，click 额外维护一个开关；内容只作补充说明。
 * 触摸设备没有 hover：按下即显示，松手后按 `touchHold` 保留再淡出。
 * @param props 提示内容、方向、外观与触发方式
 * @returns 包裹元素
 */
export function Tooltip({
  className,
  content,
  side = "top",
  variant = "dark",
  arrow = true,
  maxWidth = "14rem",
  trigger = "hover",
  touchHold = 1400,
  children,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onTouchStart,
  onTouchEnd,
  onTouchCancel,
  ...props
}: TooltipProps) {
  const [open, setOpen] = useState(false);
  const interactive = trigger === "click";
  const touchTimerRef = useRef<number | null>(null);

  function clearTouchTimer() {
    if (touchTimerRef.current !== null) {
      window.clearTimeout(touchTimerRef.current);
      touchTimerRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      if (touchTimerRef.current !== null) window.clearTimeout(touchTimerRef.current);
    };
  }, []);

  function handleTouchStart(event: ReactTouchEvent<HTMLSpanElement>) {
    onTouchStart?.(event);
    if (trigger !== "hover") return;
    clearTouchTimer();
    setOpen(true);
  }

  function handleTouchEnd(event: ReactTouchEvent<HTMLSpanElement>) {
    onTouchEnd?.(event);
    if (trigger !== "hover") return;
    clearTouchTimer();
    touchTimerRef.current = window.setTimeout(() => {
      touchTimerRef.current = null;
      setOpen(false);
    }, Math.max(0, touchHold));
  }

  function handleTouchCancel(event: ReactTouchEvent<HTMLSpanElement>) {
    onTouchCancel?.(event);
    if (trigger !== "hover") return;
    clearTouchTimer();
    setOpen(false);
  }

  return (
    <span
      data-star-tooltip=""
      className={cn("group relative inline-flex", className)}
      onClick={(event) => {
        onClick?.(event);
        if (interactive) setOpen((state) => !state);
      }}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        clearTouchTimer();
        if (trigger === "hover") setOpen(true);
      }}
      onMouseLeave={(event) => {
        onMouseLeave?.(event);
        if (trigger === "hover") setOpen(false);
      }}
      onFocus={() => trigger === "focus" && setOpen(true)}
      onBlur={() => trigger === "focus" && setOpen(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      {...props}
    >
      {children}
      <span
        role="tooltip"
        data-variant={variant}
        data-trigger={trigger}
        // opacity-0 不会从无障碍树移除，收起时必须显式隐藏，否则提示文案会被当正文朗读
        aria-hidden={open ? undefined : true}
        className={cn(
          "pointer-events-none absolute z-[var(--star-z-popover)] w-max",
          SIDE_CLASS[side],
          open ? "opacity-100" : "opacity-0",
        )}
        style={{ maxWidth }}
      >
        <span
          data-star-motion=""
          className={cn(
            "relative block rounded-[var(--star-radius-sm)] px-2 py-1 text-xs shadow-[var(--star-shadow-raise)]",
            "transition-[opacity,transform] duration-[var(--star-duration-instant)] ease-[var(--star-ease-out)]",
            open ? "translate-x-0 translate-y-0" : SIDE_OFFSET[side],
            variant === "dark"
              ? "bg-[var(--star-fg)] text-[var(--star-bg)]"
              : "border border-[var(--star-border)] bg-[var(--star-surface)] text-[var(--star-fg)]",
          )}
        >
          {content}
          {arrow ? (
            <span
              aria-hidden="true"
              className={cn(
                "absolute size-2 rotate-45",
                variant === "dark" ? "bg-[var(--star-fg)]" : "border-[var(--star-border)] bg-[var(--star-surface)]",
                side === "top" && "bottom-[-4px] left-1/2 -translate-x-1/2",
                side === "bottom" && "left-1/2 top-[-4px] -translate-x-1/2",
                side === "left" && "right-[-4px] top-1/2 -translate-y-1/2",
                side === "right" && "left-[-4px] top-1/2 -translate-y-1/2",
                variant === "light" && "border",
              )}
            />
          ) : null}
        </span>
      </span>
    </span>
  );
}

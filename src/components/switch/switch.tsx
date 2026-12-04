"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";

/** 开关属性 */
export interface SwitchProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "value"> {
  /** 受控选中态 */
  checked?: boolean;
  /** 非受控初始值 */
  defaultChecked?: boolean;
  /** 选中态变化回调 */
  onCheckedChange?: (checked: boolean) => void;
  /** 尺寸 */
  size?: "sm" | "md";
}

/**
 * 开关
 * 用 button + role="switch" 而非 checkbox，键盘空格与回车都由原生按钮负责。
 * @param props 受控值、回调、尺寸
 * @returns 开关按钮
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  {
    className,
    checked,
    defaultChecked = false,
    onCheckedChange,
    size = "md",
    disabled,
    ...props
  },
  ref,
) {
  const [on, setOn] = useControllableState({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={on}
      disabled={disabled}
      onClick={() => setOn(!on)}
      data-star-motion=""
      className={cn(
        "group relative inline-flex shrink-0 items-center rounded-[var(--star-radius-full)]",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "h-5 w-9" : "h-6 w-11",
        on ? "bg-[var(--star-primary)]" : "bg-[var(--star-border-strong)]",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-star-motion=""
        className={cn(
          "pointer-events-none block rounded-full bg-white shadow-sm",
          "transition-transform duration-[var(--star-duration-slow)] ease-[var(--star-ease-spring)]",
          "group-active:scale-90",
          size === "sm" ? "size-4" : "size-5",
          on
            ? size === "sm"
              ? "translate-x-[18px]"
              : "translate-x-[22px]"
            : "translate-x-[2px]",
        )}
      />
    </button>
  );
});

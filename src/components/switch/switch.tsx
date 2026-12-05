"use client";

import { forwardRef } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { SPRING_SNAPPY } from "../../lib/motion";

/** 开关属性 */
export interface SwitchProps extends Omit<HTMLMotionProps<"button">, "onChange" | "value"> {
  /** 受控选中态 */
  checked?: boolean;
  /** 非受控初始值 */
  defaultChecked?: boolean;
  /** 选中态变化回调 */
  onCheckedChange?: (checked: boolean) => void;
  /** 尺寸 */
  size?: "sm" | "md";
}

/** 滑块位移：容器宽度 − 滑块宽度 − 两侧留白 */
const OFFSET = { sm: 18, md: 22 } as const;

/**
 * 开关
 * 用 button + role="switch" 而非 checkbox，键盘空格与回车都由原生按钮负责。
 * 滑块位移交给 motion 弹簧，按住时整体再轻微下压，形成「捏一下」的手感。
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
  const reduce = useReducedMotion();

  return (
    <motion.button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={on}
      disabled={disabled}
      onClick={() => setOn(!on)}
      whileTap={disabled || reduce ? undefined : { scale: 0.97 }}
      transition={SPRING_SNAPPY}
      data-star-motion=""
      className={cn(
        "relative inline-flex shrink-0 touch-manipulation items-center rounded-[var(--star-radius-full)]",
        // 视觉尺寸不变，命中区向上/下各扩 8px，手指更容易点到
        "before:absolute before:-inset-2 before:content-['']",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "h-5 w-9" : "h-6 w-11",
        on ? "bg-[var(--star-primary)]" : "bg-[var(--star-border-strong)]",
        className,
      )}
      {...props}
    >
      <motion.span
        aria-hidden="true"
        data-star-motion=""
        animate={{ x: on ? OFFSET[size] : 2 }}
        transition={reduce ? { duration: 0 } : SPRING_SNAPPY}
        className={cn(
          "pointer-events-none block rounded-full bg-white shadow-sm",
          size === "sm" ? "size-4" : "size-5",
        )}
      />
    </motion.button>
  );
});

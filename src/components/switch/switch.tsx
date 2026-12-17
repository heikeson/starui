"use client";

import { forwardRef, type ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { isCustomSize } from "../../lib/control-size";
import { SPRING_SNAPPY } from "../../lib/motion";
import { Spinner } from "../spinner";

/** 开关属性 */
export interface SwitchProps extends Omit<HTMLMotionProps<"button">, "onChange" | "value"> {
  /** 受控选中态 */
  checked?: boolean;
  /** 非受控初始值 */
  defaultChecked?: boolean;
  /** 选中态变化回调 */
  onCheckedChange?: (checked: boolean) => void;
  /** 尺寸：预设档位或任意 px 轨道高度，默认 md */
  size?: "sm" | "md" | "large" | number;
  /** 加载态：禁用交互并在滑块内显示转圈 */
  loading?: boolean;
  /** 开启时轨道内文案 */
  checkedChildren?: ReactNode;
  /** 关闭时轨道内文案 */
  unCheckedChildren?: ReactNode;
}

/** 滑块位移：容器宽度 − 滑块宽度 − 单侧留白（起点固定 2px，终点对称） */
const OFFSET = { sm: 18, md: 22, large: 30 } as const;
const TRACK = {
  sm: "h-5 w-9",
  md: "h-6 w-11",
  large: "h-7 w-14",
} as const;
const KNOB = {
  sm: "size-4",
  md: "size-5",
  large: "size-6",
} as const;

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
    loading = false,
    checkedChildren,
    unCheckedChildren,
    disabled,
    style,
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
  /** 自定义尺寸按 md 的比例换算：轨道宽约 1.8 倍高，滑块比轨道矮 4px。 */
  const customTrack = isCustomSize(size)
    ? { height: size, width: Math.round(size * 1.8), knob: Math.max(10, size - 4) }
    : undefined;
  const preset = typeof size === "number" ? undefined : size;
  const trackSize = customTrack?.knob;
  const travel = customTrack
    ? customTrack.width - customTrack.knob - 2
    : preset
      ? OFFSET[preset]
      : OFFSET.md;
  const trackStyle = customTrack
    ? { height: customTrack.height, width: customTrack.width, ...style }
    : style;
  const knobStyle = trackSize ? { width: trackSize, height: trackSize } : undefined;

  return (
    <motion.button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={on}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onClick={() => setOn(!on)}
      whileTap={disabled || reduce ? undefined : { scale: 0.97 }}
      transition={SPRING_SNAPPY}
      data-star-switch=""
      data-star-motion=""
      data-size={size}
      data-loading={String(loading)}
      className={cn(
        "relative inline-flex shrink-0 touch-manipulation items-center rounded-[var(--star-radius-full)]",
        // 视觉尺寸不变，命中区上下各扩 8px；横向不越界，避免在窄容器里撑出滚动条
        "before:absolute before:inset-x-0 before:-inset-y-2 before:content-['']",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        preset && TRACK[preset],
        on ? "bg-[var(--star-primary)]" : "bg-[var(--star-border-strong)]",
        className,
      )}
      style={trackStyle}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 flex items-center text-star-3xs font-medium",
          on ? "left-1.5 text-[var(--star-primary-fg)]" : "right-1.5 text-[var(--star-fg-3)]",
        )}
      >
        {on ? checkedChildren : unCheckedChildren}
      </span>
      <motion.span
        aria-hidden="true"
        data-star-motion=""
        data-star-switch-thumb=""
        animate={{ x: on ? travel : 2 }}
        transition={reduce ? { duration: 0 } : SPRING_SNAPPY}
        className={cn(
          "pointer-events-none block rounded-full bg-white shadow-[var(--star-shadow-raise)]",
          preset && KNOB[preset],
          "grid place-items-center text-[var(--star-primary)]",
        )}
        style={knobStyle}
      >
        {loading ? <Spinner size="sm" label="" className="size-3" /> : null}
      </motion.span>
    </motion.button>
  );
});

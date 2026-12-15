import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { customBoxStyle, customSizeStyle, isCustomSize } from "../../lib/control-size";

/** 徽标位置 */
export type BadgePosition = "top-right" | "top-left" | "bottom-right" | "bottom-left";

/** 徽标变体 */
export const badgeVariants = cva(
  "inline-flex h-5 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-[var(--star-radius-full)] border px-2 text-xs font-medium leading-none tabular-nums",
  {
    variants: {
      variant: {
        neutral:
          "border-[var(--star-border)] bg-[var(--star-surface-2)] text-[var(--star-fg-2)]",
        primary:
          "border-transparent bg-[var(--star-primary-soft)] text-[var(--star-primary)]",
        success:
          "border-transparent bg-[var(--star-success-soft)] text-[var(--star-success)]",
        warning:
          "border-transparent bg-[var(--star-warning-soft)] text-[var(--star-warning)]",
        danger: "border-transparent bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
        info: "border-transparent bg-[var(--star-info-soft)] text-[var(--star-info)]",
        outline: "border-[var(--star-border-strong)] bg-transparent text-[var(--star-fg-2)]",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

/** 徽标属性 */
export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants> & {
    /** 数字；传了以后替代 children */
    count?: number;
    /** 数字上限，超出显示 max+，默认 99 */
    max?: number;
    /** 只显示圆点 */
    dot?: boolean;
    /** 任意 px 高度；圆点时为边长，不传则跟随 20px 预设 */
    size?: number;
    /** 作为附件贴到父容器 */
    position?: BadgePosition;
    /** 是否播放一次轻微入场，默认 true */
    animated?: boolean;
  };

const POSITION_CLASS: Record<BadgePosition, string> = {
  "top-right": "absolute right-0 top-0 translate-x-1/2 -translate-y-1/2",
  "top-left": "absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2",
  "bottom-right": "absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2",
  "bottom-left": "absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
};

const COUNTER_CLASS: Record<NonNullable<BadgeProps["variant"]>, string> = {
  neutral: "border-transparent bg-[var(--star-fg)] text-[var(--star-bg)]",
  primary: "border-transparent bg-[var(--star-primary)] text-[var(--star-primary-fg)]",
  success: "border-transparent bg-[var(--star-success)] text-[var(--star-bg)]",
  warning: "border-transparent bg-[var(--star-warning)] text-[var(--star-bg)]",
  danger: "border-transparent bg-[var(--star-danger)] text-[var(--star-danger-fg)]",
  info: "border-transparent bg-[var(--star-info)] text-[var(--star-bg)]",
  outline: "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg)]",
};

/**
 * 徽标
 * @param props 变体与原生 span 属性
 * @returns span 元素
 */
export function Badge({
  className,
  variant,
  count,
  max = 99,
  dot = false,
  size,
  position,
  animated = true,
  children,
  style,
  ...props
}: BadgeProps) {
  const isDot = dot || count === 0;
  const text = count === undefined ? children : count > max ? `${max}+` : String(count);
  const sizeStyle = isCustomSize(size)
    ? isDot
      ? customBoxStyle(size)
      : {
          ...customSizeStyle(size),
          minWidth: `${size}px`,
          fontSize: `${Math.max(10, Math.round(size * 0.55))}px`,
        }
    : undefined;
  return (
    <span
      data-star-badge=""
      data-star-badge-counter={count === undefined ? undefined : ""}
      data-star-motion=""
      data-dot={String(isDot)}
      data-size={isCustomSize(size) ? "custom" : undefined}
      data-animated={String(animated)}
      className={cn(
        badgeVariants({ variant }),
        (count !== undefined || dot) && COUNTER_CLASS[variant ?? "neutral"],
        !isDot && count !== undefined && !isCustomSize(size) && "min-w-5 px-1.5",
        isDot && !isCustomSize(size) && "size-2 min-w-2 border-0 p-0 shadow-none",
        isCustomSize(size) && "border-0 p-0 shadow-none",
        position && "z-10 ring-2 ring-[var(--star-badge-ring,var(--star-surface))]",
        position && POSITION_CLASS[position],
        className,
      )}
      style={{ ...sizeStyle, ...style }}
      {...props}
    >
      {isDot ? <span className="sr-only">有更新</span> : text}
    </span>
  );
}

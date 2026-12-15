import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { customBoxStyle, isCustomSize } from "../../lib/control-size";

/** 角标位置：作为附件贴在容器右上 / 左上 / 右下 / 左下 */
export type NotificationBadgePosition = "top-right" | "top-left" | "bottom-right" | "bottom-left";

/** 角标属性 */
export interface NotificationBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** 未读数；0 或省略时显示为小圆点 */
  count?: number;
  /** 上限，超出显示 `max+`，默认 99 */
  max?: number;
  /** 强制小圆点，不看 count */
  dot?: boolean;
  /** count 为 0 时是否也显示数字「0」，默认 false（显示圆点） */
  showZero?: boolean;
  /** 语气色，默认 danger */
  tone?: "primary" | "danger";
  /** 尺寸：预设档位或任意 px 高度（圆点为边长），默认 md */
  size?: "sm" | "md" | number;
  /** 外观 */
  variant?: "solid" | "outline";
  /** 作为附件贴到父容器上（父元素需 `relative`）；不传则按行内元素渲染 */
  position?: NotificationBadgePosition;
  /** 外圈描边，颜色可用 `--star-badge-ring` 覆盖，默认页面底色 */
  ring?: boolean;
  /** 无障碍文案，默认按未读数自动生成 */
  label?: string;
  /** 是否播放入场弹跳，默认 true */
  animated?: boolean;
}

const TONE_CLASS = {
  primary: "bg-[var(--star-primary)] text-[var(--star-primary-fg)]",
  danger: "bg-[var(--star-danger)] text-[var(--star-danger-fg)]",
} as const;

const OUTLINE_CLASS = {
  primary: "border border-[var(--star-primary)] bg-[var(--star-surface)] text-[var(--star-primary)]",
  danger: "border border-[var(--star-danger)] bg-[var(--star-surface)] text-[var(--star-danger)]",
} as const;

const POSITION_CLASS: Record<NotificationBadgePosition, string> = {
  "top-right": "absolute right-0 top-0 translate-x-1/2 -translate-y-1/2",
  "top-left": "absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2",
  "bottom-right": "absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2",
  "bottom-left": "absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
};

/**
 * 未读角标
 * 数字形态带最小宽度，超过上限显示 `99+`；纯色圆点用 `dot`，`count=0` 默认也退化为圆点，
 * 需要显示 0 时传 `showZero`。传 `position` 时变成绝对定位的附件（父元素需 relative）。
 * 弹跳只在数字变化时重播：圆点走本体，数字走内部 span 的 key。
 * @param props 未读数、上限、位置、描边与动画开关
 * @returns 角标元素
 */
export function NotificationBadge({
  className,
  count = 0,
  max = 99,
  dot = false,
  showZero = false,
  tone = "danger",
  size = "md",
  variant = "solid",
  position,
  ring = false,
  label,
  animated = true,
  style,
  ...props
}: NotificationBadgeProps) {
  const isDot = dot || (count <= 0 && !showZero);
  const text = count > max ? `${max}+` : String(count);
  const ariaLabel = label ?? (isDot ? "有新通知" : `${text} 条未读`);
  const sizeStyle = isCustomSize(size)
    ? isDot
      ? customBoxStyle(size)
      : {
          height: `${size}px`,
          minWidth: `${size}px`,
          fontSize: `${Math.max(9, Math.round(size * 0.55))}px`,
        }
    : undefined;

  return (
    <span
      role="img"
      aria-label={ariaLabel}
      data-star-notification-badge=""
      data-star-motion=""
      data-tone={tone}
      data-size={String(size)}
      data-variant={variant}
      data-dot={String(isDot)}
      data-animated={String(animated)}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[var(--star-radius-full)] text-star-xs font-semibold leading-none tabular-nums",
        variant === "solid" ? TONE_CLASS[tone] : OUTLINE_CLASS[tone],
        !isCustomSize(size) &&
          (isDot
            ? size === "sm"
              ? "size-2"
              : "size-2.5"
            : size === "sm"
              ? "h-4 min-w-4 px-1 text-star-2xs"
              : "h-5 min-w-5 px-1.5"),
        isCustomSize(size) && "px-1",
        ring && "ring-2 ring-[var(--star-badge-ring,var(--star-bg))]",
        position && POSITION_CLASS[position],
        className,
      )}
      style={{ ...sizeStyle, ...style }}
      {...props}
    >
      {isDot ? null : (
        // key 跟着数字走：数字一变就重新挂载，弹一下表示"有新东西"
        <span key={text} aria-hidden="true" data-star-badge-value="">
          {text}
        </span>
      )}
    </span>
  );
}

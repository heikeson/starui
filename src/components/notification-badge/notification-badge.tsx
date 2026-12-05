import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 角标属性 */
export interface NotificationBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** 未读数；0 或省略时显示为小圆点 */
  count?: number;
  /** 上限，超出显示 `max+`，默认 99 */
  max?: number;
  /** 强制小圆点，不看 count */
  dot?: boolean;
  /** 语气色，默认 danger */
  tone?: "primary" | "danger";
  /** 无障碍文案，默认按未读数自动生成 */
  label?: string;
  /** 是否播放入场弹跳，默认 true */
  animated?: boolean;
}

const TONE_CLASS = {
  primary: "bg-[var(--star-primary)] text-[var(--star-primary-fg)]",
  danger: "bg-[var(--star-danger)] text-[var(--star-danger-fg)]",
} as const;

/**
 * 未读角标
 * 数字形态带最小宽度，超过上限显示 `99+`；纯色圆点用 `dot`。
 * 弹跳动画只在挂载时播一次，随后新增数字不会再抖。
 * @param props 未读数、上限、语气与动画开关
 * @returns 角标元素
 */
export function NotificationBadge({
  className,
  count = 0,
  max = 99,
  dot = false,
  tone = "danger",
  label,
  animated = true,
  ...props
}: NotificationBadgeProps) {
  const isDot = dot || count <= 0;
  const text = count > max ? `${max}+` : String(count);
  const ariaLabel = label ?? (isDot ? "有新通知" : `${text} 条未读`);

  return (
    <span
      role="img"
      aria-label={ariaLabel}
      data-star-notification-badge=""
      data-star-motion=""
      data-tone={tone}
      data-dot={String(isDot)}
      data-animated={String(animated)}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[var(--star-radius-full)] text-[11px] font-semibold leading-none tabular-nums",
        TONE_CLASS[tone],
        isDot ? "size-2.5" : "h-5 min-w-5 px-1.5",
        className,
      )}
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

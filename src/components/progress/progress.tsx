import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 进度条属性 */
export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** 当前值（0 ~ max），超出范围自动截断 */
  value: number;
  /** 最大值 */
  max?: number;
  /** 无障碍标签 */
  label?: string;
}

/**
 * 进度条
 * @param props 当前值、最大值与标签
 * @returns 进度条元素
 */
export function Progress({ className, value, max = 100, label = "进度", ...props }: ProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={value}
      className={cn(
        "h-2 w-full overflow-hidden rounded-[var(--star-radius-full)] bg-[var(--star-surface-2)]",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-[inherit] bg-[var(--star-primary)]",
          "transition-[width] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
        )}
        style={{ width: `${percent}%` }}
        data-star-motion=""
      />
    </div>
  );
}

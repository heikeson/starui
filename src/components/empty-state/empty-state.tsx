import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 空状态属性 */
export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  /** 标题 */
  title?: string;
  /** 补充说明 */
  description?: string;
  /** 图标，默认一个虚线圆 */
  icon?: ReactNode;
  /** 操作区，通常放一个主按钮 */
  action?: ReactNode;
  /** 紧凑模式：更小的内边距，适合卡片内部 */
  compact?: boolean;
  /** 版式，默认 default */
  variant?: "default" | "inline" | "card";
  /** 尺寸，默认 md */
  size?: "sm" | "md";
  /**
   * 挂载时是否播放进场（淡入 + 上浮 4px），默认 true。
   * 只在首次出现时播一次；数据刷新导致的重新渲染不会重播。
   */
  animated?: boolean;
}

/**
 * 空状态
 * 用虚线圆 + 居中排版收住「没有数据」的场景；不给默认插画，
 * 保持和其它组件一样的克制，图标与操作都由使用方决定。
 * @param props 标题、说明、图标、操作与进场开关
 * @returns 空状态区块
 */
export function EmptyState({
  className,
  title = "暂无内容",
  description,
  icon,
  action,
  compact = false,
  variant = "default",
  size = "md",
  animated = true,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-star-empty-state=""
      data-star-motion=""
      data-variant={variant}
      data-size={size}
      data-animated={String(animated)}
      className={cn(
        "flex items-center justify-center gap-3 bg-[var(--star-surface)] text-center",
        variant === "default" &&
          "flex-col rounded-[var(--star-radius-lg)] border border-dashed border-[var(--star-border-strong)]",
        variant === "inline" && "flex-row justify-start rounded-[var(--star-radius-md)] px-4 py-3 text-left",
        variant === "card" &&
          "flex-col rounded-[var(--star-radius-lg)] border border-[var(--star-border)] shadow-[var(--star-shadow-card)]",
        compact || size === "sm" ? "px-4 py-6" : "px-6 py-12",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid place-items-center rounded-full border border-dashed border-[var(--star-border-strong)]",
          "bg-[var(--star-surface-2)] text-[var(--star-fg-3)]",
          compact || size === "sm" ? "size-10" : "size-14",
        )}
      >
        {icon ?? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className={compact || size === "sm" ? "size-5" : "size-6"}
          >
            <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z" strokeLinejoin="round" />
            <path d="M4 8.5 12 13l8-4.5M12 13v7" strokeLinejoin="round" />
          </svg>
        )}
      </span>

      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-[var(--star-fg)]">{title}</p>
        {description ? (
          <p className="max-w-sm text-xs leading-relaxed text-[var(--star-fg-2)]">{description}</p>
        ) : null}
      </div>

      {action ? <div className="mt-1 flex items-center gap-2">{action}</div> : null}
    </div>
  );
}

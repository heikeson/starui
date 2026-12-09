"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 提示条语气 */
export type AlertTone = "info" | "success" | "warning" | "danger" | "neutral";

/** 提示条属性 */
export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** 语气，默认 info；danger / warning 会自动升级为 alert 语义 */
  tone?: AlertTone;
  /** 主文案 */
  title: ReactNode;
  /** 补充说明 */
  description?: ReactNode;
  /** 自定义图标，传 false 隐藏 */
  icon?: ReactNode | false;
  /** 右侧操作区 */
  action?: ReactNode;
  /** 显示关闭按钮 */
  closable?: boolean;
  /** 关闭回调；不传时只隐藏关闭按钮的行为由外部控制 */
  onClose?: () => void;
  /** 通栏模式：去掉圆角与左右边框，用于页面顶部公告 */
  banner?: boolean;
  /** 左侧语义色条，默认显示 */
  showBar?: boolean;
  /** 入场动画，默认 true */
  animated?: boolean;
}

const TONE_STYLE: Record<
  AlertTone,
  { surface: string; bar: string; icon: string }
> = {
  info: {
    surface: "border-[var(--star-info)]/25 bg-[var(--star-info-soft)]",
    bar: "bg-[var(--star-info)]",
    icon: "text-[var(--star-info)]",
  },
  success: {
    surface: "border-[var(--star-success)]/25 bg-[var(--star-success-soft)]",
    bar: "bg-[var(--star-success)]",
    icon: "text-[var(--star-success)]",
  },
  warning: {
    surface: "border-[var(--star-warning)]/25 bg-[var(--star-warning-soft)]",
    bar: "bg-[var(--star-warning)]",
    icon: "text-[var(--star-warning)]",
  },
  danger: {
    surface: "border-[var(--star-danger)]/25 bg-[var(--star-danger-soft)]",
    bar: "bg-[var(--star-danger)]",
    icon: "text-[var(--star-danger)]",
  },
  neutral: {
    surface: "border-[var(--star-border)] bg-[var(--star-surface-2)]",
    bar: "bg-[var(--star-fg-3)]",
    icon: "text-[var(--star-fg-2)]",
  },
};

const TONE_ICON: Record<AlertTone, ReactNode> = {
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" strokeLinecap="round" />
      <path d="M12 7.6h.01" strokeLinecap="round" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.4 12.2 2.4 2.4 4.8-5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  warning: (
    <>
      <path d="M12 4.6 20 19H4L12 4.6Z" strokeLinejoin="round" />
      <path d="M12 10v4" strokeLinecap="round" />
      <path d="M12 16.6h.01" strokeLinecap="round" />
    </>
  ),
  danger: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m9.2 9.2 5.6 5.6M14.8 9.2l-5.6 5.6" strokeLinecap="round" />
    </>
  ),
  neutral: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12h7" strokeLinecap="round" />
    </>
  ),
};

/**
 * 提示条
 * 左侧 3px 语义色条 + 低饱和小底，比通体描边更轻，不会看起来像输入框。
 * 危险与警告自动使用 `role="alert"`，其余用 `role="status"`。
 * @param props 语气、标题、说明、操作与关闭
 * @returns 提示条
 */
export function Alert({
  tone = "info",
  title,
  description,
  icon,
  action,
  closable = false,
  onClose,
  banner = false,
  showBar = true,
  animated = true,
  className,
  ...props
}: AlertProps) {
  const urgent = tone === "danger" || tone === "warning";
  const style = TONE_STYLE[tone];

  return (
    <div
      role={urgent ? "alert" : "status"}
      aria-live={urgent ? "assertive" : "polite"}
      data-star-alert=""
      data-star-motion=""
      data-tone={tone}
      data-banner={String(banner)}
      data-animated={String(animated)}
      className={cn(
        "relative flex gap-3 overflow-hidden border px-4 py-3 text-left",
        banner ? "rounded-none border-x-0" : "rounded-[var(--star-radius-md)]",
        style.surface,
        className,
      )}
      {...props}
    >
      {showBar ? (
        <span
          aria-hidden="true"
          data-star-alert-bar=""
          className={cn("absolute inset-y-0 left-0 w-[3px]", style.bar)}
        />
      ) : null}

      {icon === false ? null : (
        <span
          aria-hidden="true"
          data-star-alert-icon=""
          className={cn("mt-0.5 shrink-0", style.icon)}
        >
          {icon ?? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="size-4"
            >
              {TONE_ICON[tone]}
            </svg>
          )}
        </span>
      )}

      <div data-star-alert-content="" className="min-w-0 flex-1">
        <p data-star-alert-title="" className="text-sm font-medium leading-5 text-[var(--star-fg)]">
          {title}
        </p>
        {description ? (
          <div
            data-star-alert-description=""
            className="mt-1 text-xs leading-relaxed text-[var(--star-fg-2)]"
          >
            {description}
          </div>
        ) : null}
        {action ? (
          <div
            data-star-alert-action=""
            className="mt-2.5 flex flex-wrap items-center gap-2"
          >
            {action}
          </div>
        ) : null}
      </div>

      {closable ? (
        <button
          type="button"
          aria-label="关闭提示"
          onClick={onClose}
          className={cn(
            "-mr-1 -mt-1 grid size-7 shrink-0 place-items-center self-start rounded-[var(--star-radius-xs)]",
            "text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-fg)]/8 hover:text-[var(--star-fg)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          )}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3.5" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
      ) : null}
    </div>
  );
}

"use client";

import {
  forwardRef,
  useId,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { Skeleton } from "../skeleton";

/** 指标趋势方向 */
export type StatTrend = "up" | "down" | "flat";

/** 趋势语义色 */
export type StatTrendTone = "auto" | "success" | "danger" | "neutral";

/** 数值语气 */
export type StatTone = "default" | "primary" | "success" | "warning" | "danger" | "info";

/** 指标尺寸 */
export type StatSize = "sm" | "md" | "lg";

/** 指标属性 */
export interface StatProps extends Omit<HTMLAttributes<HTMLDivElement>, "prefix"> {
  /** 指标名称 */
  label: ReactNode;
  /** 指标值 */
  value: ReactNode;
  /** 数值前缀 */
  prefix?: ReactNode;
  /** 数值后缀 */
  suffix?: ReactNode;
  /** 辅助说明 */
  description?: ReactNode;
  /** 变化量文案 */
  delta?: ReactNode;
  /** 趋势方向 */
  trend?: StatTrend;
  /** 趋势颜色；auto 时上涨为成功、下降为危险 */
  trendTone?: StatTrendTone;
  /** 数值语气，默认 default */
  tone?: StatTone;
  /** 尺寸，默认 md */
  size?: StatSize;
  /** 右上角图标槽位 */
  icon?: ReactNode;
  /** 显示描边卡片 */
  bordered?: boolean;
  /** 加载态用骨架占住数值宽度 */
  loading?: boolean;
}

const VALUE_CLASS: Record<StatSize, string> = {
  sm: "text-xl",
  md: "text-3xl",
  lg: "text-[2.5rem]",
};

const TONE_CLASS: Record<StatTone, string> = {
  default: "text-[var(--star-fg)]",
  primary: "text-[var(--star-primary)]",
  success: "text-[var(--star-success)]",
  warning: "text-[var(--star-warning)]",
  danger: "text-[var(--star-danger)]",
  info: "text-[var(--star-info)]",
};

const TREND_ARROW: Record<StatTrend, string> = {
  up: "↑",
  down: "↓",
  flat: "→",
};

const TREND_TONE_CLASS: Record<Exclude<StatTrendTone, "auto">, string> = {
  success: "text-[var(--star-success)]",
  danger: "text-[var(--star-danger)]",
  neutral: "text-[var(--star-fg-3)]",
};

/**
 * 指标
 * 名称、数值、变化量与说明按统一层级排列；趋势箭头只作视觉提示，
 * 可访问文本仍由 delta 自己表达，不吃掉原始内容。
 * @param props 指标文案、趋势、尺寸与槽位
 * @returns 指标元素
 */
export const Stat = forwardRef<HTMLDivElement, StatProps>(function Stat(
  {
    className,
    label,
    value,
    prefix,
    suffix,
    description,
    delta,
    trend,
    trendTone = "auto",
    tone = "default",
    size = "md",
    icon,
    bordered = false,
    loading = false,
    children,
    ...props
  },
  ref,
) {
  const labelId = useId();
  const resolvedTrend =
    trendTone === "auto"
      ? trend === "up"
        ? TREND_TONE_CLASS.success
        : trend === "down"
          ? TREND_TONE_CLASS.danger
          : TREND_TONE_CLASS.neutral
      : TREND_TONE_CLASS[trendTone];

  return (
    <div
      ref={ref}
      role="group"
      aria-labelledby={labelId}
      aria-busy={loading || undefined}
      data-star-stat=""
      data-size={size}
      data-tone={tone}
      data-loading={String(loading)}
      className={cn(
        "flex min-w-0 flex-col gap-2 bg-[var(--star-surface)] text-[var(--star-fg)]",
        bordered
          ? "rounded-[var(--star-radius-lg)] border border-[var(--star-border)] p-4 shadow-[var(--star-shadow-card)]"
          : "p-1",
        className,
      )}
      {...props}
    >
      <div data-star-stat-head="" className="flex items-start justify-between gap-3">
        <p
          id={labelId}
          data-star-stat-label=""
          className="min-w-0 text-xs font-medium leading-relaxed text-[var(--star-fg-2)]"
        >
          {label}
        </p>
        {icon ? (
          <span
            data-star-stat-icon=""
            className="shrink-0 text-[var(--star-fg-3)]"
            aria-hidden="true"
          >
            {icon}
          </span>
        ) : null}
      </div>

      <div data-star-stat-value-row="" className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-1">
        {prefix ? (
          <span className="shrink-0 text-sm font-medium text-[var(--star-fg-3)]">{prefix}</span>
        ) : null}
        {loading ? (
          <Skeleton className="h-[1.2em] w-24 rounded-[var(--star-radius-xs)]" />
        ) : (
          <span
            data-star-stat-value=""
            className={cn(
              "min-w-0 break-words font-semibold leading-none tracking-[-0.03em] tabular-nums",
              VALUE_CLASS[size],
              TONE_CLASS[tone],
            )}
          >
            {value}
          </span>
        )}
        {suffix ? (
          <span className="shrink-0 text-xs font-medium text-[var(--star-fg-3)]">{suffix}</span>
        ) : null}
      </div>

      {delta || trend ? (
        <div
          data-star-stat-trend=""
          data-trend={trend}
          className={cn("flex flex-wrap items-center gap-1.5 text-xs", resolvedTrend)}
        >
          {trend ? <span aria-hidden="true">{TREND_ARROW[trend]}</span> : null}
          {delta ? <span className="font-medium tabular-nums">{delta}</span> : null}
        </div>
      ) : null}

      {description ? (
        <p
          data-star-stat-description=""
          className="text-star-xs leading-relaxed text-[var(--star-fg-3)]"
        >
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
});

"use client";

import { useState, type ReactNode } from "react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";

const WEEK_LABELS = ["一", "二", "三", "四", "五", "六", "日"];

/**
 * 生成某月的 42 格网格（周一起始）
 * @param year 年
 * @param month 月（0 起）
 * @returns 42 个日期
 */
export function buildMonthGrid(year: number, month: number): Date[] {
  const first = new Date(year, month, 1);
  // getDay 周日为 0，这里换算成「周一为 0」
  const offset = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - offset);
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
}

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

const pad = (value: number) => String(value).padStart(2, "0");

/** 日历属性 */
export interface CalendarProps {
  /** 受控选中日期 */
  value?: Date;
  /** 非受控选中日期 */
  defaultValue?: Date;
  /** 选中回调 */
  onSelect?: (date: Date) => void;
  /** 受控月份 */
  month?: Date;
  /** 非受控初始月份，默认当前月 */
  defaultMonth?: Date;
  /** 是否显示相邻月份的日子，默认 true */
  showOutsideDays?: boolean;
  /** 模式：按日或按月 */
  mode?: "month" | "year";
  /** 禁用日期 */
  disabledDate?: (date: Date) => boolean;
  /** 事件条：键为 `YYYY-MM-DD` */
  events?: Record<string, ReactNode[]>;
  className?: string;
}

/**
 * 日历
 * 纯月面板，不弹层；周一起始，42 格保证每个月的行数一致，切换月份不会跳高度。
 * 选中与「今天」用不同视觉：选中是实心主色，今天是描边。
 * @param props 选中值、月份与开关
 * @returns 日历面板
 */
export function Calendar({
  value,
  defaultValue,
  onSelect,
  month,
  defaultMonth,
  showOutsideDays = true,
  mode = "month",
  disabledDate,
  events = {},
  className,
}: CalendarProps) {
  const today = new Date();
  const [selected, setSelected] = useControllableState<Date | undefined>({
    value,
    defaultValue,
    onChange: (next) => {
      if (next) onSelect?.(next);
    },
  });
  const [internalMonth, setInternalMonth] = useState(() => defaultMonth ?? today);
  const view = month ?? internalMonth;
  const year = view.getFullYear();
  const monthIndex = view.getMonth();
  const days = buildMonthGrid(year, monthIndex);

  function shift(step: number) {
    const next = new Date(year, monthIndex + step, 1);
    if (month) return;
    setInternalMonth(next);
  }

  function shiftYear(step: number) {
    const next = new Date(year + step, monthIndex, 1);
    if (month) return;
    setInternalMonth(next);
  }

  return (
    <div
      data-star-motion=""
      className={cn(
        "inline-flex w-[19rem] flex-col gap-2 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-3",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="上个月"
          onClick={() => (mode === "year" ? shiftYear(-1) : shift(-1))}
          className="inline-flex size-7 items-center justify-center rounded-[6px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
            <path d="m14 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <p aria-live="polite" className="text-sm font-medium tabular-nums text-[var(--star-fg)]">
          {mode === "year" ? `${year} 年` : `${year} 年 ${pad(monthIndex + 1)} 月`}
        </p>

        <button
          type="button"
          aria-label="下个月"
          onClick={() => (mode === "year" ? shiftYear(1) : shift(1))}
          className="inline-flex size-7 items-center justify-center rounded-[6px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
            <path d="m10 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {mode === "month" ? (
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-[var(--star-fg-3)]">
          {WEEK_LABELS.map((label) => (
            <span key={label} className="py-1">
              {label}
            </span>
          ))}
        </div>
      ) : null}

      {mode === "year" ? (
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, index) => {
            const date = new Date(year, index, 1);
            const isSelected = selected
              ? selected.getFullYear() === year && selected.getMonth() === index
              : false;
            return (
              <button
                key={index}
                type="button"
                disabled={disabledDate?.(date)}
                onClick={() => setSelected(date)}
                aria-pressed={isSelected}
                className={cn(
                  "h-9 rounded-[6px] text-sm transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                  isSelected
                    ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                    : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)]",
                  disabledDate?.(date) && "cursor-not-allowed opacity-35",
                )}
              >
                {index + 1} 月
              </button>
            );
          })}
        </div>
      ) : (
      <div className="grid grid-cols-7 gap-1">
        {days.map((date) => {
          const outside = date.getMonth() !== monthIndex;
          const isSelected = selected ? sameDay(date, selected) : false;
          const isToday = sameDay(date, today);
          const key = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
          const dayEvents = events[key] ?? [];
          const disabled = disabledDate?.(date) ?? false;
          return (
            <button
              key={date.toISOString()}
              type="button"
              onClick={() => setSelected(date)}
              disabled={disabled}
              aria-label={`${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`}
              aria-current={isToday ? "date" : undefined}
              aria-pressed={isSelected}
              className={cn(
                "relative inline-flex h-8 flex-col items-center justify-center rounded-[6px] text-xs tabular-nums",
                "transition-[background-color,color,border-color] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                outside && !showOutsideDays && "invisible",
                outside && "text-[var(--star-fg-3)]/60",
                !outside && "text-[var(--star-fg-2)]",
                isToday && !isSelected && "border border-[var(--star-border-strong)] text-[var(--star-fg)]",
                isSelected
                  ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                  : "hover:bg-[var(--star-surface-2)]",
                disabled && "cursor-not-allowed opacity-35",
              )}
            >
              <span>{date.getDate()}</span>
              {dayEvents.length ? (
                <span aria-hidden="true" className="absolute bottom-0.5 flex gap-0.5">
                  {dayEvents.slice(0, 3).map((_, index) => (
                    <span key={index} className="size-1 rounded-full bg-current opacity-70" />
                  ))}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      )}
    </div>
  );
}

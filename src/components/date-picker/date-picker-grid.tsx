"use client";

import dayjs from "dayjs";
import { cn } from "../../lib/cn";
import { sameDay, startOfDay } from "../../lib/date";
import { pad } from "../../lib/pad";
import { buildMonthGrid } from "../calendar";
import type { DatePickerMode, DatePickerValue } from "./date-picker";

export const WEEK = ["一", "二", "三", "四", "五", "六", "日"];

interface GridProps {
  month: Date;
  mode: DatePickerMode;
  value?: DatePickerValue;
  pendingStart?: Date;
  disabledDate?: (date: Date) => boolean;
  onPick: (date: Date) => void;
  onShift: (step: number) => void;
}

export function DateGrid({
  month,
  mode,
  value,
  pendingStart,
  disabledDate,
  onPick,
  onShift,
}: GridProps) {
  const view = dayjs(month);
  const days = buildMonthGrid(view.year(), view.month());
  const selected = value ? (Array.isArray(value) ? value : [value]) : [];
  const rangeStart = pendingStart ?? (Array.isArray(value) ? value[0] : undefined);
  const rangeEnd = Array.isArray(value) && !pendingStart ? value[1] : undefined;

  function inRange(date: Date) {
    if (mode !== "range" || !rangeStart || !rangeEnd) return false;
    const time = startOfDay(date).getTime();
    return time > startOfDay(rangeStart).getTime() && time < startOfDay(rangeEnd).getTime();
  }

  function moveFocus(event: React.KeyboardEvent<HTMLDivElement>) {
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>("[data-date-cell]:not(:disabled)"),
    );
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0) {
      buttons[0]?.focus();
      return;
    }
    const delta = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" ? -7 : 7;
    buttons[Math.min(buttons.length - 1, Math.max(0, index + delta))]?.focus();
  }

  if (mode === "month") {
    return (
      <div className="w-64">
        <GridHeader
          label={`${view.year()} 年`}
          onPrev={() => onShift(-12)}
          onNext={() => onShift(12)}
        />
        <div className="mt-2 grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, index) => {
            const date = new Date(view.year(), index, 1);
            const active = value && !Array.isArray(value) && dayjs(value).isSame(date, "month");
            return (
              <button
                key={index}
                type="button"
                data-date-cell=""
                disabled={disabledDate?.(date)}
                onClick={() => onPick(date)}
                className={cn(
                  "h-9 rounded-[var(--star-radius-sm)] text-sm transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                  active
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
      </div>
    );
  }

  if (mode === "year") {
    const startYear = view.year() - 5;
    return (
      <div className="w-64">
        <GridHeader
          label={`${startYear} – ${startYear + 11}`}
          onPrev={() => onShift(-144)}
          onNext={() => onShift(144)}
        />
        <div className="mt-2 grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, index) => {
            const year = startYear + index;
            const date = new Date(year, 0, 1);
            const active = value && !Array.isArray(value) && dayjs(value).year() === year;
            return (
              <button
                key={year}
                type="button"
                data-date-cell=""
                disabled={disabledDate?.(date)}
                onClick={() => onPick(date)}
                className={cn(
                  "h-9 rounded-[var(--star-radius-sm)] text-sm transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                  active
                    ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                    : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)]",
                  disabledDate?.(date) && "cursor-not-allowed opacity-35",
                )}
              >
                {year}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="w-64">
      <GridHeader
        label={`${view.year()} 年 ${pad(view.month() + 1)} 月`}
        onPrev={() => onShift(-1)}
        onNext={() => onShift(1)}
      />
      <div className="mt-2 grid grid-cols-7 text-center text-star-xs text-[var(--star-fg-3)]">
        {WEEK.map((label) => (
          <span key={label} className="py-1">{label}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1" onKeyDown={moveFocus}>
        {days.map((date) => {
          const outside = date.getMonth() !== view.month();
          const active = selected.some((item) => sameDay(item, date));
          const middle = inRange(date);
          return (
            <button
              key={date.toISOString()}
              type="button"
              data-date-cell=""
              disabled={disabledDate?.(date)}
              onClick={() => onPick(date)}
              aria-label={dayjs(date).format("YYYY-MM-DD")}
              aria-pressed={active}
              className={cn(
                "inline-flex h-8 items-center justify-center rounded-[var(--star-radius-sm)] text-xs tabular-nums",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                outside && "text-[var(--star-fg-3)]/55",
                !outside && !active && "text-[var(--star-fg-2)]",
                middle && "bg-[var(--star-primary-soft)] text-[var(--star-fg)]",
                active
                  ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                  : "hover:bg-[var(--star-surface-2)]",
                disabledDate?.(date) && "cursor-not-allowed opacity-35",
              )}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function GridHeader({
  label,
  onPrev,
  onNext,
}: {
  label: string;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <button
        type="button"
        aria-label="上一页"
        onClick={onPrev}
        className="inline-flex size-7 items-center justify-center rounded-[var(--star-radius-sm)] text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
      >
        ‹
      </button>
      <p className="text-sm font-medium tabular-nums text-[var(--star-fg)]">{label}</p>
      <button
        type="button"
        aria-label="下一页"
        onClick={onNext}
        className="inline-flex size-7 items-center justify-center rounded-[var(--star-radius-sm)] text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
      >
        ›
      </button>
    </div>
  );
}


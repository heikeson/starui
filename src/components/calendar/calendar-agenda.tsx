"use client";

import { useState, type ReactNode } from "react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import type { CalendarEvent, CalendarEventTone } from "./calendar";

const WEEKDAY = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
const TONE_CLASS: Record<CalendarEventTone, string> = {
  primary: "bg-[var(--star-primary-soft)] text-[var(--star-primary)]",
  success: "bg-[var(--star-success-soft)] text-[var(--star-success)]",
  warning: "bg-[var(--star-warning-soft)] text-[var(--star-warning)]",
  danger: "bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
  neutral: "bg-[var(--star-surface-2)] text-[var(--star-fg-2)]",
};

const pad = (value: number) => String(value).padStart(2, "0");

function toDay(value: Date | string): Date {
  if (value instanceof Date) {
    return new Date(value.getFullYear(), value.getMonth(), value.getDate());
  }
  const matched = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (matched) {
    return new Date(Number(matched[1]), Number(matched[2]) - 1, Number(matched[3]));
  }
  const parsed = new Date(value);
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

interface AgendaEvent {
  id: string;
  start: Date;
  end: Date;
  title: ReactNode;
  tone: CalendarEventTone;
  color?: string;
  source: CalendarEvent;
}

function normalizeEvents(events: CalendarAgendaProps["events"]): AgendaEvent[] {
  if (!events) return [];
  if (Array.isArray(events)) {
    return events.map((event, index) => {
      const start = toDay(event.date);
      const end = event.end ? toDay(event.end) : start;
      return {
        id: event.id ?? `agenda-${index}`,
        start: end < start ? end : start,
        end: end < start ? start : end,
        title: event.title,
        tone: event.tone ?? "primary",
        color: event.color,
        source: event,
      };
    });
  }
  return Object.entries(events).flatMap(([date, titles]) =>
    titles.map((title, index) => {
      const day = toDay(date);
      return {
        id: `${date}-${index}`,
        start: day,
        end: day,
        title,
        tone: "primary" as const,
        source: { date, title, tone: "primary" },
      };
    }),
  );
}

/** 日历议程属性；移动端替代大月历的纵向列表 */
export interface CalendarAgendaProps {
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
  /** 月份切换回调，受控 month 时用于同步 */
  onMonthChange?: (month: Date) => void;
  /** 事件：与 Calendar 相同的数组或旧 Record 结构 */
  events?: CalendarEvent[] | Record<string, ReactNode[]>;
  /** 点击事件回调 */
  onEventClick?: (event: CalendarEvent) => void;
  /** 禁用日期；只阻止日期选择，不影响已有事件展示 */
  disabledDate?: (date: Date) => boolean;
  /** 没有事件时的占位文案 */
  emptyText?: ReactNode;
  /** 追加到根节点的类名 */
  className?: string;
}

/**
 * 日历议程
 * 按日期纵向列出当月事件，专为窄容器准备；月份切换、选中与事件点击语义与 Calendar 一致。
 * @param props 月份、事件、选中值与回调
 * @returns 议程列表
 */
export function CalendarAgenda({
  value,
  defaultValue,
  onSelect,
  month,
  defaultMonth,
  onMonthChange,
  events = [],
  onEventClick,
  disabledDate,
  emptyText = "本月没有安排。",
  className,
}: CalendarAgendaProps) {
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  const [internalMonth, setInternalMonth] = useState(() => defaultMonth ?? today);
  const view = month ?? internalMonth;
  const year = view.getFullYear();
  const monthIndex = view.getMonth();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const [selected, setSelected] = useControllableState<Date | undefined>({
    value,
    defaultValue,
    onChange: (next) => {
      if (next) onSelect?.(next);
    },
  });
  const normalized = normalizeEvents(events);

  function commitMonth(next: Date) {
    onMonthChange?.(next);
    if (!month) setInternalMonth(next);
  }

  function shift(step: number) {
    commitMonth(new Date(year, monthIndex + step, 1));
  }

  function select(date: Date) {
    if (disabledDate?.(date)) return;
    setSelected(date);
  }

  const groups = Array.from({ length: daysInMonth }, (_, index) => {
    const date = new Date(year, monthIndex, index + 1);
    const todays = normalized.filter((event) => event.start <= date && date <= event.end);
    return { date, events: todays };
  }).filter((group) => group.events.length > 0);

  return (
    <section
      aria-label="日历议程"
      data-star-calendar-agenda=""
      className={cn(
        "flex w-full flex-col gap-4 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 shadow-[var(--star-shadow-card)]",
        className,
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--star-fg-3)]">
            Agenda
          </p>
          <p
            aria-live="polite"
            className="mt-0.5 text-xl font-semibold tracking-tight text-[var(--star-fg)] tabular-nums"
          >
            {year} 年 {pad(monthIndex + 1)} 月
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1 rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-1">
          <button
            type="button"
            aria-label="上个月"
            onClick={() => shift(-1)}
            className="inline-flex size-8 items-center justify-center rounded-[var(--star-radius-sm)] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
              <path d="m14.5 6.5-5.5 5.5 5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => {
              if (year !== today.getFullYear() || monthIndex !== today.getMonth()) {
                commitMonth(new Date(today.getFullYear(), today.getMonth(), 1));
              }
              select(new Date(today.getFullYear(), today.getMonth(), today.getDate()));
            }}
            className="inline-flex h-8 items-center justify-center rounded-[var(--star-radius-sm)] px-2.5 text-xs font-medium text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-primary-soft)] hover:text-[var(--star-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            今天
          </button>
          <button
            type="button"
            aria-label="下个月"
            onClick={() => shift(1)}
            className="inline-flex size-8 items-center justify-center rounded-[var(--star-radius-sm)] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
              <path d="m9.5 6.5 5.5 5.5-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </header>

      {groups.length ? (
        <ol className="flex list-none flex-col gap-2">
          {groups.map(({ date, events: dayEvents }) => {
            const key = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
            const selectedDay = selected ? sameDate(selected, date) : false;
            const isToday = key === todayKey;
            return (
              <li
                key={key}
                className="overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)]"
              >
                <button
                  type="button"
                  onClick={() => select(date)}
                  disabled={disabledDate?.(date)}
                  aria-label={key}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 border-b border-[var(--star-border)] px-3 py-2.5 text-left transition-colors",
                    "hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--star-ring)]",
                    selectedDay && "bg-[var(--star-primary-soft)]",
                    disabledDate?.(date) && "cursor-not-allowed opacity-45",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-[var(--star-radius-full)] text-sm font-semibold tabular-nums",
                        selectedDay
                          ? "bg-[var(--star-primary)] text-[var(--star-primary-fg)]"
                          : "bg-[var(--star-surface-2)] text-[var(--star-fg)]",
                      )}
                    >
                      {pad(date.getDate())}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] text-[var(--star-fg-3)]">
                        {date.getMonth() + 1} 月 · {WEEKDAY[date.getDay()]}
                      </span>
                      <span className="block truncate text-sm font-medium text-[var(--star-fg)]">
                        {dayEvents.length} 项安排
                      </span>
                    </span>
                  </span>
                  {isToday ? (
                    <span className="shrink-0 rounded-[var(--star-radius-full)] bg-[var(--star-primary-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--star-primary)]">
                      今天
                    </span>
                  ) : null}
                </button>
                <div className="flex flex-col gap-1 p-2">
                  {dayEvents.map((event) => (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => {
                        select(date);
                        onEventClick?.(event.source);
                      }}
                      className={cn(
                        "flex min-w-0 items-center gap-2 rounded-[var(--star-radius-sm)] px-2.5 py-2 text-left text-xs transition-[filter] hover:brightness-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                        TONE_CLASS[event.tone],
                      )}
                      style={event.color ? { borderLeft: `3px solid ${event.color}` } : undefined}
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
                      <span className="min-w-0 flex-1">{event.title}</span>
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="rounded-[var(--star-radius-md)] border border-dashed border-[var(--star-border)] px-4 py-6 text-center text-xs text-[var(--star-fg-3)]">
          {emptyText}
        </p>
      )}
    </section>
  );
}

function sameDate(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

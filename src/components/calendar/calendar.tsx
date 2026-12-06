"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { REDUCED_FADE, SPRING_SOFT } from "../../lib/motion";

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

const sameMonth = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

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
  /** 月份切换回调，受控 month 时用于同步 */
  onMonthChange?: (month: Date) => void;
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
 * 纯月面板，不弹层；周一起始，42 格保证每个月的行数一致。
 * 月份切换带方向位移动画，方向键可跨网格移动焦点；选中是实心、今天是主色描边。
 * @param props 选中值、月份与开关
 * @returns 日历面板
 */
export function Calendar({
  value,
  defaultValue,
  onSelect,
  month,
  defaultMonth,
  onMonthChange,
  showOutsideDays = true,
  mode = "month",
  disabledDate,
  events = {},
  className,
}: CalendarProps) {
  const today = new Date();
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState(0);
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

  function commitMonth(next: Date) {
    onMonthChange?.(next);
    if (!month) setInternalMonth(next);
  }

  function shift(step: number) {
    setDirection(step);
    const next = new Date(year, monthIndex + (mode === "year" ? step * 12 : step), 1);
    commitMonth(next);
  }

  function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
    const delta =
      event.key === "ArrowLeft"
        ? -1
        : event.key === "ArrowRight"
          ? 1
          : event.key === "ArrowUp"
            ? -7
            : event.key === "ArrowDown"
              ? 7
              : 0;
    const isEdge = event.key === "Home" || event.key === "End";
    if (!delta && !isEdge) return;
    event.preventDefault();
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>("[data-calendar-day]:not(:disabled)"),
    );
    if (!buttons.length) return;
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0) {
      buttons[0].focus();
      return;
    }
    const next = isEdge
      ? event.key === "Home"
        ? 0
        : buttons.length - 1
      : Math.min(buttons.length - 1, Math.max(0, index + delta));
    buttons[next]?.focus();
  }

  function select(date: Date) {
    setSelected(date);
    if (!sameMonth(date, view)) {
      setDirection(date.getTime() > view.getTime() ? 1 : -1);
      commitMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    }
  }

  function goToday() {
    if (disabledDate?.(today)) return;
    select(today);
  }

  const panelVariants = {
    enter: (dir: number) =>
      reduce
        ? { opacity: 0 }
        : { opacity: 0, x: dir >= 0 ? 18 : -18, filter: "blur(3px)" },
    center: { opacity: 1, x: 0, filter: "blur(0px)" },
    exit: (dir: number) =>
      reduce
        ? { opacity: 0 }
        : { opacity: 0, x: dir >= 0 ? -14 : 14, filter: "blur(2px)" },
  };

  return (
    <div
      data-star-calendar=""
      data-star-motion=""
      data-view={mode}
      className={cn(
        "inline-flex w-[20rem] flex-col gap-3 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 shadow-[var(--star-shadow-card)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--star-fg-3)]">
            {mode === "year" ? "Month view" : "Calendar"}
          </p>
          <p
            aria-live="polite"
            className="mt-0.5 truncate text-base font-semibold tracking-tight text-[var(--star-fg)] tabular-nums"
          >
            {mode === "year" ? `${year} 年` : `${year} 年 ${pad(monthIndex + 1)} 月`}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            aria-label={mode === "year" ? "上一年" : "上个月"}
            onClick={() => shift(-1)}
            className="inline-flex size-8 items-center justify-center rounded-[var(--star-radius-sm)] text-[var(--star-fg-2)] transition-[background-color,color,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
              <path d="m14.5 6.5-5.5 5.5 5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="回到今天"
            onClick={goToday}
            className="inline-flex h-8 items-center justify-center rounded-[var(--star-radius-sm)] px-2 text-[11px] font-medium text-[var(--star-fg-3)] transition-[background-color,color,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-primary-soft)] hover:text-[var(--star-primary)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            今
          </button>
          <button
            type="button"
            aria-label={mode === "year" ? "下一年" : "下个月"}
            onClick={() => shift(1)}
            className="inline-flex size-8 items-center justify-center rounded-[var(--star-radius-sm)] text-[var(--star-fg-2)] transition-[background-color,color,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
              <path d="m9.5 6.5 5.5 5.5-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {mode === "month" ? (
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium uppercase tracking-wide text-[var(--star-fg-3)]">
          {WEEK_LABELS.map((label) => (
            <span key={label} className="py-1">
              {label}
            </span>
          ))}
        </div>
      ) : null}

      <div ref={gridRef} className="relative min-h-[15.5rem]">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          {mode === "year" ? (
            <motion.div
              key={`year-${year}`}
              custom={direction}
              variants={panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={reduce ? REDUCED_FADE : SPRING_SOFT}
              className="grid grid-cols-3 gap-1.5"
            >
              {Array.from({ length: 12 }, (_, index) => {
                const date = new Date(year, index, 1);
                const isSelected = selected
                  ? selected.getFullYear() === year && selected.getMonth() === index
                  : false;
                const isCurrent = today.getFullYear() === year && today.getMonth() === index;
                const disabled = disabledDate?.(date) ?? false;
                return (
                  <button
                    key={index}
                    type="button"
                    data-calendar-day=""
                    disabled={disabled}
                    onClick={() => select(date)}
                    aria-pressed={isSelected}
                    className={cn(
                      "relative inline-flex h-12 items-center justify-center rounded-[var(--star-radius-sm)] text-sm tabular-nums",
                      "transition-[background-color,color,box-shadow,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)] active:scale-[0.97]",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                      isSelected
                        ? "bg-[var(--star-primary)] font-semibold text-[var(--star-primary-fg)] shadow-[var(--star-shadow-card)]"
                        : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
                      isCurrent && !isSelected && "ring-1 ring-inset ring-[var(--star-primary)]/35",
                      disabled && "cursor-not-allowed opacity-35",
                    )}
                  >
                    {index + 1} 月
                    {isCurrent ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1.5 size-1 rounded-full bg-current opacity-70"
                      />
                    ) : null}
                  </button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`month-${year}-${monthIndex}`}
              custom={direction}
              variants={panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={reduce ? REDUCED_FADE : SPRING_SOFT}
              onKeyDown={moveFocus}
              className="grid grid-cols-7 gap-1"
            >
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
                    data-calendar-day=""
                    onClick={() => select(date)}
                    disabled={disabled}
                    aria-label={key}
                    aria-current={isToday ? "date" : undefined}
                    aria-pressed={isSelected}
                    className={cn(
                      "relative mx-auto inline-flex size-9 flex-col items-center justify-center rounded-full text-xs tabular-nums",
                      "transition-[background-color,color,box-shadow,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                      outside && !showOutsideDays && "invisible",
                      outside && "text-[var(--star-fg-3)]/55",
                      !outside && !isSelected && "text-[var(--star-fg-2)]",
                      isSelected
                        ? "bg-[var(--star-primary)] font-semibold text-[var(--star-primary-fg)] shadow-[0_5px_14px_-8px_var(--star-primary)]"
                        : "hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] active:scale-95",
                      isToday && !isSelected && "ring-1 ring-inset ring-[var(--star-primary)]/45",
                      disabled && "cursor-not-allowed opacity-35",
                    )}
                  >
                    <span className="relative z-10">{date.getDate()}</span>
                    {dayEvents.length ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 flex items-center gap-0.5"
                      >
                        {dayEvents.slice(0, 3).map((_, index) => (
                          <span
                            key={index}
                            className={cn(
                              "size-0.5 rounded-full",
                              isSelected ? "bg-current" : "bg-[var(--star-primary)]",
                            )}
                          />
                        ))}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[var(--star-border)] pt-2 text-[10px] text-[var(--star-fg-3)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[var(--star-primary)]" aria-hidden="true" />
          周一开始 · 42 格
        </span>
        <span className="tabular-nums">
          {selected
            ? `${selected.getFullYear()}-${pad(selected.getMonth() + 1)}-${pad(selected.getDate())}`
            : "未选择"}
        </span>
      </div>
    </div>
  );
}

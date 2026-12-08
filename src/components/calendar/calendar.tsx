"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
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

/** 日历尺寸：紧凑 / 默认 / 大日历 */
export type CalendarSize = "sm" | "md" | "lg";

/** 日历事件语义色 */
export type CalendarEventTone = "primary" | "success" | "warning" | "danger" | "neutral";

/** 日历事件；`end` 与 `date` 不同即可跨天 */
export interface CalendarEvent {
  /** 稳定标识，缺省时按数组下标生成 */
  id?: string;
  /** 开始日期，支持 Date 或 YYYY-MM-DD */
  date: Date | string;
  /** 结束日期，默认同 `date` */
  end?: Date | string;
  /** 事件标题 */
  title: ReactNode;
  /** 语义色，默认 primary */
  tone?: CalendarEventTone;
  /** 自定义色；传入后覆盖 tone 的背景与文字色 */
  color?: string;
}

/** 区间高亮；用于大日历的日期段选择 */
export interface CalendarRange {
  start?: Date;
  end?: Date;
}

interface NormalizedEvent {
  id: string;
  start: Date;
  end: Date;
  title: ReactNode;
  tone: CalendarEventTone;
  color?: string;
}

const dayKey = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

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

function normalizeEvents(events: CalendarProps["events"]): NormalizedEvent[] {
  if (!events) return [];
  if (Array.isArray(events)) {
    return events.map((event, index) => {
      const start = toDay(event.date);
      const end = event.end ? toDay(event.end) : start;
      return {
        id: event.id ?? `event-${index}`,
        start: end < start ? end : start,
        end: end < start ? start : end,
        title: event.title,
        tone: event.tone ?? "primary",
        color: event.color,
      };
    });
  }
  return Object.entries(events).flatMap(([date, titles]) =>
    titles.map((title, index) => {
      const start = toDay(date);
      return {
        id: `${date}-${index}`,
        start,
        end: start,
        title,
        tone: "primary" as const,
      };
    }),
  );
}

const EVENT_TONE_CLASS: Record<CalendarEventTone, string> = {
  primary: "bg-[var(--star-primary-soft)] text-[var(--star-primary)]",
  success: "bg-[var(--star-success-soft)] text-[var(--star-success)]",
  warning: "bg-[var(--star-warning-soft)] text-[var(--star-warning)]",
  danger: "bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
  neutral: "bg-[var(--star-surface-2)] text-[var(--star-fg-2)]",
};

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
  /** 尺寸，默认 md；lg 渲染带事件条的大日历 */
  size?: CalendarSize;
  /** 禁用日期 */
  disabledDate?: (date: Date) => boolean;
  /** 事件：兼容旧的 `YYYY-MM-DD` → ReactNode[]，也支持结构化事件数组 */
  events?: Record<string, ReactNode[]> | CalendarEvent[];
  /** 区间高亮，只影响视觉，不自动回写选中值 */
  range?: CalendarRange;
  /** 点击事件条 */
  onEventClick?: (event: CalendarEvent) => void;
  /** 大日历每周最多显示几条事件，默认 3 */
  maxEventLanes?: number;
  /** 追加到根节点的类名 */
  className?: string;
}

interface WeekSegment {
  event: NormalizedEvent;
  startCol: number;
  endCol: number;
  lane: number;
}

/**
 * 把跨周事件裁成当前周段，并分配不重叠的纵向轨道。
 * @param week 当前周的 7 个日期
 * @param events 全部事件
 * @param maxLanes 最多显示几条
 * @returns 可见事件段与溢出的条数
 */
function layoutWeek(week: Date[], events: NormalizedEvent[], maxLanes: number) {
  const keys = week.map(dayKey);
  const visible: WeekSegment[] = [];
  let hidden = 0;
  const lanes: Array<Array<[number, number]>> = [];

  const sorted = events
    .map((event) => {
      const startKey = dayKey(event.start);
      const endKey = dayKey(event.end);
      const startCol = keys.findIndex((key) => key >= startKey);
      if (startCol < 0) return null;
      let endCol = -1;
      for (let index = startCol; index < keys.length; index += 1) {
        if (keys[index] <= endKey) endCol = index;
      }
      if (endCol < startCol) return null;
      return { event, startCol, endCol };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .sort((a, b) => a.startCol - b.startCol || a.endCol - b.endCol);

  for (const item of sorted) {
    let lane = 0;
    while (
      lane < maxLanes &&
      lanes[lane]?.some(([start, end]) => !(item.endCol < start || item.startCol > end))
    ) {
      lane += 1;
    }
    if (lane >= maxLanes) {
      hidden += 1;
      continue;
    }
    lanes[lane] ??= [];
    lanes[lane].push([item.startCol, item.endCol]);
    visible.push({ ...item, lane });
  }

  return { visible, hidden };
}

interface LargeWeekProps {
  week: Date[];
  monthIndex: number;
  today: Date;
  selected?: Date;
  rangeStart?: Date;
  rangeEnd?: Date;
  events: NormalizedEvent[];
  disabledDate?: (date: Date) => boolean;
  showOutsideDays: boolean;
  maxLanes: number;
  onSelect: (date: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
  first: boolean;
}

/**
 * 大日历的一行：7 个日期格 + 叠在上方的跨天事件条。
 * @param props 当前周、选中态与事件
 * @returns 周行
 */
function LargeWeek({
  week,
  monthIndex,
  today,
  selected,
  rangeStart,
  rangeEnd,
  events,
  disabledDate,
  showOutsideDays,
  maxLanes,
  onSelect,
  onEventClick,
  first,
}: LargeWeekProps) {
  const lanes = Math.max(1, Math.round(maxLanes));
  const { visible, hidden } = layoutWeek(week, events, lanes);

  return (
    <div
      className={cn(
        "relative grid min-h-[7.25rem] grid-cols-7",
        first ? "border-0" : "border-t border-[var(--star-border)]",
      )}
    >
      {week.map((date) => {
        const outside = date.getMonth() !== monthIndex;
        const isSelected = selected ? sameDay(date, selected) : false;
        const isToday = sameDay(date, today);
        const inRange = Boolean(
          rangeStart && rangeEnd && date >= rangeStart && date <= rangeEnd,
        );
        const disabled = disabledDate?.(date) ?? false;
        const key = dayKey(date);
        const count = events.filter(
          (event) => key >= dayKey(event.start) && key <= dayKey(event.end),
        ).length;

        return (
          <button
            key={key}
            type="button"
            data-calendar-day=""
            onClick={() => onSelect(date)}
            disabled={disabled}
            aria-label={`${key}${count ? `，${count} 个事件` : ""}`}
            aria-current={isToday ? "date" : undefined}
            aria-pressed={isSelected}
            data-in-range={inRange || undefined}
            className={cn(
              "relative flex min-h-[7.25rem] flex-col items-start border-r border-[var(--star-border)] px-2 pb-8 pt-2 text-left last:border-r-0",
              "transition-colors duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
              "focus-visible:z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--star-ring)]",
              outside && !showOutsideDays && "invisible",
              inRange && "bg-[var(--star-primary-soft)]",
              isSelected && "bg-[var(--star-primary-soft)]",
              !inRange && !isSelected && "hover:bg-[var(--star-surface-2)]",
              disabled && "cursor-not-allowed opacity-35",
            )}
          >
            <span
              className={cn(
                "relative z-10 inline-flex size-7 items-center justify-center rounded-full text-[13px] tabular-nums",
                outside && "text-[var(--star-fg-3)]/55",
                !outside && !isSelected && !isToday && "text-[var(--star-fg-2)]",
                isToday && "bg-[var(--star-primary)] font-semibold text-[var(--star-primary-fg)]",
                !isToday && isSelected && "font-semibold text-[var(--star-primary)]",
              )}
            >
              {date.getDate()}
            </span>
          </button>
        );
      })}

      {visible.map(({ event, startCol, endCol, lane }) => (
        <div
          key={`${event.id}-${startCol}`}
          className="absolute z-20 px-1"
          style={{
            left: `${(startCol / 7) * 100}%`,
            width: `${((endCol - startCol + 1) / 7) * 100}%`,
            top: `calc(2.25rem + ${lane * 1.5}rem)`,
          }}
        >
          <button
            type="button"
            disabled={!onEventClick}
            data-calendar-event=""
            onClick={(click) => {
              click.stopPropagation();
              onEventClick?.({
                id: event.id,
                date: event.start,
                end: event.end,
                title: event.title,
                tone: event.tone,
                color: event.color,
              });
            }}
            aria-label={`事件：${typeof event.title === "string" ? event.title : event.id}`}
            title={typeof event.title === "string" ? event.title : undefined}
            className={cn(
              "flex h-5 w-full items-center overflow-hidden rounded-full px-2 text-left text-[10px] font-medium leading-none",
              "transition-[opacity,transform] duration-[var(--star-duration-fast)] enabled:hover:opacity-80 enabled:active:scale-[0.99]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] disabled:pointer-events-none",
              EVENT_TONE_CLASS[event.tone],
            )}
            style={
              event.color
                ? {
                    color: event.color,
                    backgroundColor: `color-mix(in oklab, ${event.color} 16%, transparent)`,
                  }
                : undefined
            }
          >
            <span className="truncate">{event.title}</span>
          </button>
        </div>
      ))}

      {hidden > 0 ? (
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 right-2 z-20 text-[10px] font-medium tabular-nums text-[var(--star-fg-3)]"
        >
          +{hidden}
        </span>
      ) : null}
    </div>
  );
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
  size = "md",
  disabledDate,
  events = [],
  range,
  onEventClick,
  maxEventLanes = 3,
  className,
}: CalendarProps) {
  const today = new Date();
  const reduce = useReducedMotion();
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
  const isLarge = size === "lg";
  const normalizedEvents = normalizeEvents(events);
  const rangeStart = range?.start ? toDay(range.start) : undefined;
  const rangeEnd = range?.end ? toDay(range.end) : undefined;
  const normalizedRangeStart =
    rangeStart && rangeEnd && rangeEnd < rangeStart ? rangeEnd : rangeStart;
  const normalizedRangeEnd =
    rangeStart && rangeEnd && rangeEnd < rangeStart ? rangeStart : rangeEnd;
  const monthStart = new Date(year, monthIndex, 1);
  const monthEnd = new Date(year, monthIndex + 1, 0);
  const monthEventCount = normalizedEvents.filter(
    (event) => event.end >= monthStart && event.start <= monthEnd,
  ).length;

  function commitMonth(next: Date) {
    onMonthChange?.(next);
    if (!month) setInternalMonth(next);
  }

  function shift(step: number, unit: "month" | "year" = "month") {
    setDirection(step);
    const span = unit === "year" || mode === "year" ? 12 : 1;
    const next = new Date(year, monthIndex + step * span, 1);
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

  const weeks = Array.from({ length: 6 }, (_, index) =>
    days.slice(index * 7, index * 7 + 7),
  );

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
      data-size={size}
      className={cn(
        "flex flex-col rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
        isLarge ? "w-full gap-4 p-4 sm:p-5" : "inline-flex w-[20rem] max-w-full gap-3 p-4",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--star-fg-3)]">
            {mode === "year" ? "Month view" : isLarge ? "Large calendar" : "Calendar"}
          </p>
          <p
            aria-live="polite"
            className={cn(
              "mt-0.5 truncate font-semibold tracking-tight text-[var(--star-fg)] tabular-nums",
              isLarge ? "text-xl" : "text-base",
            )}
          >
            {mode === "year" ? `${year} 年` : `${year} 年 ${pad(monthIndex + 1)} 月`}
          </p>
        </div>

        <div
          className={cn(
            "flex shrink-0 items-center",
            isLarge ? "gap-1 rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-1" : "gap-1",
          )}
        >
          {isLarge && mode === "month" ? (
            <button
              type="button"
              aria-label="上一年"
              onClick={() => shift(-1, "year")}
              className="inline-flex size-8 items-center justify-center rounded-[var(--star-radius-sm)] text-[var(--star-fg-2)] transition-[background-color,color,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-surface)] hover:text-[var(--star-fg)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              <span className="flex -space-x-2" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                  <path d="m14.5 6.5-5.5 5.5 5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                  <path d="m14.5 6.5-5.5 5.5 5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
          ) : null}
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
            className={cn(
              "inline-flex h-8 items-center justify-center rounded-[var(--star-radius-sm)] font-medium transition-[background-color,color,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-primary-soft)] hover:text-[var(--star-primary)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
              isLarge ? "px-2.5 text-xs text-[var(--star-fg-2)]" : "px-2 text-[11px] text-[var(--star-fg-3)]",
            )}
          >
            {isLarge ? "今天" : "今"}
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
          {isLarge && mode === "month" ? (
            <button
              type="button"
              aria-label="下一年"
              onClick={() => shift(1, "year")}
              className="inline-flex size-8 items-center justify-center rounded-[var(--star-radius-sm)] text-[var(--star-fg-2)] transition-[background-color,color,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-surface)] hover:text-[var(--star-fg)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              <span className="flex -space-x-2" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                  <path d="m9.5 6.5 5.5 5.5-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                  <path d="m9.5 6.5 5.5 5.5-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
          ) : null}
        </div>
      </div>

      {mode === "month" && !isLarge ? (
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium uppercase tracking-wide text-[var(--star-fg-3)]">
          {WEEK_LABELS.map((label) => (
            <span key={label} className="py-1">
              {label}
            </span>
          ))}
        </div>
      ) : null}

      <div className={cn("relative", isLarge ? "min-h-[43.5rem]" : "min-h-[15.5rem]")}>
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
          ) : isLarge ? (
            <motion.div
              key={`large-${year}-${monthIndex}`}
              custom={direction}
              variants={panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={reduce ? REDUCED_FADE : SPRING_SOFT}
              onKeyDown={moveFocus}
              className="overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)]"
            >
              <div className="grid grid-cols-7 border-b border-[var(--star-border)] bg-[var(--star-surface-2)]/55 text-center text-[11px] font-medium tracking-wide text-[var(--star-fg-3)]">
                {WEEK_LABELS.map((label, index) => (
                  <span
                    key={label}
                    className={cn(
                      "py-2.5",
                      index >= 5 && "text-[var(--star-fg-3)]/80",
                    )}
                  >
                    {label}
                  </span>
                ))}
              </div>
              {weeks.map((week, index) => (
                <LargeWeek
                  key={dayKey(week[0])}
                  week={week}
                  monthIndex={monthIndex}
                  today={today}
                  selected={selected}
                  rangeStart={normalizedRangeStart}
                  rangeEnd={normalizedRangeEnd}
                  events={normalizedEvents}
                  disabledDate={disabledDate}
                  showOutsideDays={showOutsideDays}
                  maxLanes={maxEventLanes}
                  onSelect={select}
                  onEventClick={onEventClick}
                  first={index === 0}
                />
              ))}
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
                const dayEvents = normalizedEvents.filter(
                  (event) => key >= dayKey(event.start) && key <= dayKey(event.end),
                );
                const disabled = disabledDate?.(date) ?? false;
                return (
                  <button
                    key={date.toISOString()}
                    type="button"
                    data-calendar-day=""
                    onClick={() => select(date)}
                    disabled={disabled}
                    aria-label={`${key}${dayEvents.length ? `，${dayEvents.length} 个事件` : ""}`}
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
                        {dayEvents.slice(0, 3).map((event, index) => (
                          <span
                            key={`${event.id}-${index}`}
                            className={cn(
                              "size-0.5 rounded-full",
                              isSelected
                                ? "bg-current"
                                : event.tone === "success"
                                  ? "bg-[var(--star-success)]"
                                  : event.tone === "warning"
                                    ? "bg-[var(--star-warning)]"
                                    : event.tone === "danger"
                                      ? "bg-[var(--star-danger)]"
                                      : event.tone === "neutral"
                                        ? "bg-[var(--star-fg-3)]"
                                        : "bg-[var(--star-primary)]",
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

      <div
        className={cn(
          "flex items-center justify-between gap-2 border-t border-[var(--star-border)] text-[var(--star-fg-3)]",
          isLarge ? "pt-3 text-[11px]" : "pt-2 text-[10px]",
        )}
      >
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[var(--star-primary)]" aria-hidden="true" />
          {isLarge
            ? `周一开始 · ${monthEventCount ? `${monthEventCount} 个事件` : "暂无事件"}`
            : "周一开始 · 42 格"}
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

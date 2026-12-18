"use client";

import { cn } from "../../lib/cn";
import { dayKey, sameDay } from "../../lib/date";
import type { NormalizedCalendarEvent as NormalizedEvent } from "./normalize-events";
import type { CalendarEvent } from "./calendar";
import { EVENT_TONE_CLASS, layoutWeek } from "./calendar-layout";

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
export function LargeWeek({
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
                "relative z-10 inline-flex size-7 items-center justify-center rounded-full text-star-base tabular-nums",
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
              "flex h-5 w-full items-center overflow-hidden rounded-full px-2 text-left text-star-2xs font-medium leading-none",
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
          className="absolute bottom-1.5 right-2 z-20 text-star-2xs font-medium tabular-nums text-[var(--star-fg-3)]"
        >
          +{hidden}
        </span>
      ) : null}
    </div>
  );
}

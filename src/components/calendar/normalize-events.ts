import type { ReactNode } from "react";
import { startOfDay } from "../../lib/date";
import type { CalendarEvent, CalendarEventTone } from "./calendar";

/** 归一后的日历事件：月历与议程视图共用同一套解析、排序与点击召回 */
export interface NormalizedCalendarEvent {
  /** 稳定 id：优先用传入的 `id`，否则按前缀与下标生成 */
  id: string;
  /** 开始日（当天零点） */
  start: Date;
  /** 结束日（当天零点，不早于 start） */
  end: Date;
  /** 标题 */
  title: ReactNode;
  /** 语义色 */
  tone: CalendarEventTone;
  /** 自定义色 */
  color?: string;
  /** 原始输入，供 `onEventClick` 回传 */
  source: CalendarEvent;
}

/** 事件输入：数组，或旧版的「日期 → 标题列表」映射 */
export type CalendarEventInput = CalendarEvent[] | Record<string, ReactNode[]> | undefined;

/** 归一化选项 */
export interface NormalizeCalendarEventsOptions {
  /** 自动 id 前缀，月历用 `event`、议程用 `agenda` */
  idPrefix?: string;
}

/**
 * 归一日历事件
 * 数组形态保留原始对象供点击回传；映射形态没有原始对象，用等价的事件对象代替。
 * 开始日晚于结束日时自动对调，避免区间比较拿到负长度。
 * @param events 事件输入
 * @param options id 前缀
 * @returns 归一后的事件列表
 */
export function normalizeCalendarEvents(
  events: CalendarEventInput,
  options: NormalizeCalendarEventsOptions = {},
): NormalizedCalendarEvent[] {
  const { idPrefix = "event" } = options;
  if (!events) return [];

  if (Array.isArray(events)) {
    return events.map((event, index) => {
      const start = startOfDay(event.date);
      const end = event.end ? startOfDay(event.end) : start;
      return {
        id: event.id ?? `${idPrefix}-${index}`,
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
      const day = startOfDay(date);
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

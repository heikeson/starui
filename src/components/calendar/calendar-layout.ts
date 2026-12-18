import { dayKey } from "../../lib/date";
import type { NormalizedCalendarEvent as NormalizedEvent } from "./normalize-events";
import type { CalendarEventTone } from "./calendar";

export const WEEK_LABELS = ["一", "二", "三", "四", "五", "六", "日"];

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


export const EVENT_TONE_CLASS: Record<CalendarEventTone, string> = {
  primary: "bg-[var(--star-primary-soft)] text-[var(--star-primary)]",
  success: "bg-[var(--star-success-soft)] text-[var(--star-success)]",
  warning: "bg-[var(--star-warning-soft)] text-[var(--star-warning)]",
  danger: "bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
  neutral: "bg-[var(--star-surface-2)] text-[var(--star-fg-2)]",
};


export interface WeekSegment {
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
export function layoutWeek(week: Date[], events: NormalizedEvent[], maxLanes: number) {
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



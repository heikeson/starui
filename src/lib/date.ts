/**
 * @file 日期工具
 * @description 日历与日期选择器原先各自实现了「归一到某天零点」「月初」「同一天」，
 * 写法分三类：手写 `new Date(y, m, d)`、dayjs `startOf`、`setHours` 链。
 * 这里统一用 dayjs 表达，语义与改造前的每一个调用点逐个对齐：本地时区，
 * `YYYY-MM-DD` 这类纯日期字符串按本地零点解析（dayjs 对 date-only 字符串就是这个行为）。
 * @created 2026-12-09 19:20
 * @updated 2026-12-09 19:20
 */
import dayjs from "dayjs";

/**
 * 归一到当天零点
 * @param value Date 或可被 dayjs 解析的字符串
 * @returns 本地时区当天 00:00:00.000
 */
export function startOfDay(value: Date | string): Date {
  return dayjs(value).startOf("day").toDate();
}

/**
 * 判断是否同一天
 * @param a 日期 A
 * @param b 日期 B
 * @returns 年月日完全相同时为 true
 */
export function sameDay(a: Date | string, b: Date | string): boolean {
  return dayjs(a).isSame(dayjs(b), "day");
}

/**
 * 判断是否同一个月
 * @param a 日期 A
 * @param b 日期 B
 * @returns 年月相同时为 true
 */
export function sameMonth(a: Date | string, b: Date | string): boolean {
  return dayjs(a).isSame(dayjs(b), "month");
}

/**
 * 当月一号零点
 * @param value Date 或可被 dayjs 解析的字符串
 * @returns 本地时区当月 1 日 00:00:00.000
 */
export function startOfMonth(value: Date | string): Date {
  return dayjs(value).startOf("month").toDate();
}

/**
 * 日期键 `YYYY-MM-DD`
 * 用于按天分组与区间比较；与原先手写 `getFullYear + pad` 的输出一致。
 * @param value Date 或可被 dayjs 解析的字符串
 * @returns 形如 `2026-12-09` 的字符串
 */
export function dayKey(value: Date | string): string {
  return dayjs(value).format("YYYY-MM-DD");
}

/**
 * 抹掉毫秒
 * @param value 日期
 * @param keepSeconds 为真时保留秒；日期时间选择器不带秒列时传假，秒一并归零
 * @returns 新的 Date，不修改入参
 */
export function truncateSeconds(value: Date, keepSeconds = false): Date {
  const next = new Date(value);
  next.setMilliseconds(0);
  if (!keepSeconds) next.setSeconds(0);
  return next;
}

import { describe, expect, it } from "vitest";
import {
  dayKey,
  sameDay,
  sameMonth,
  startOfDay,
  startOfMonth,
  truncateSeconds,
} from "./date";

/** 本地时区的时间点，避免用 ISO 字符串引入时区偏移 */
const local = (year: number, month: number, day: number, hour = 0, minute = 0, second = 0, ms = 0) =>
  new Date(year, month - 1, day, hour, minute, second, ms);

describe("日期工具", () => {
  it("startOfDay 归一到本地零点，Date 与纯日期字符串结果一致", () => {
    expect(startOfDay(local(2026, 12, 9, 13, 45, 30, 250)).getTime()).toBe(
      local(2026, 12, 9).getTime(),
    );
    expect(startOfDay("2026-12-09").getTime()).toBe(local(2026, 12, 9).getTime());
  });

  it("sameDay 只看年月日，sameMonth 只看年月", () => {
    expect(sameDay(local(2026, 12, 9, 1), local(2026, 12, 9, 23))).toBe(true);
    expect(sameDay(local(2026, 12, 9), local(2026, 12, 10))).toBe(false);
    expect(sameMonth(local(2026, 12, 1), local(2026, 12, 31))).toBe(true);
    expect(sameMonth(local(2026, 12, 31), local(2027, 1, 1))).toBe(false);
  });

  it("startOfMonth 取当月一号零点", () => {
    expect(startOfMonth(local(2026, 12, 31, 22, 10)).getTime()).toBe(local(2026, 12, 1).getTime());
  });

  it("dayKey 输出补零的 YYYY-MM-DD", () => {
    expect(dayKey(local(2026, 1, 5))).toBe("2026-01-05");
    expect(dayKey(local(2026, 12, 24))).toBe("2026-12-24");
  });

  it("truncateSeconds 不修改入参，按 keepSeconds 决定秒是否归零", () => {
    const source = local(2026, 12, 9, 10, 20, 30, 400);

    expect(truncateSeconds(source, false).getTime()).toBe(local(2026, 12, 9, 10, 20).getTime());
    expect(truncateSeconds(source, true).getTime()).toBe(local(2026, 12, 9, 10, 20, 30).getTime());
    expect(source.getSeconds()).toBe(30);
    expect(source.getMilliseconds()).toBe(400);
  });

  it("无法解析的字符串得到 Invalid Date，不会抛错", () => {
    expect(Number.isNaN(startOfDay("not a date").getTime())).toBe(true);
  });
});

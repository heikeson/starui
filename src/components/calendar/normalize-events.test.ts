import { describe, expect, it } from "vitest";
import { normalizeCalendarEvents } from "./normalize-events";

const local = (year: number, month: number, day: number) => new Date(year, month - 1, day);

describe("normalizeCalendarEvents", () => {
  it("数组形态：归一到当天零点，id 用传入值或前缀加下标", () => {
    const events = [{ date: "2026-12-09", title: "晨会", tone: "success" as const }];
    const [event] = normalizeCalendarEvents(events);

    expect(event.id).toBe("event-0");
    expect(event.start.getTime()).toBe(local(2026, 12, 9).getTime());
    expect(event.end.getTime()).toBe(event.start.getTime());
    expect(event.tone).toBe("success");
    expect(event.source).toBe(events[0]);
  });

  it("开始日晚于结束日时自动对调，区间始终非负", () => {
    const [event] = normalizeCalendarEvents([
      { date: local(2026, 12, 20), end: local(2026, 12, 10), title: "跨天" },
    ]);

    expect(event.start.getTime()).toBe(local(2026, 12, 10).getTime());
    expect(event.end.getTime()).toBe(local(2026, 12, 20).getTime());
  });

  it("idPrefix 区分月历与议程的自动 id", () => {
    const events = [{ date: "2026-12-09", title: "晨会" }];

    expect(normalizeCalendarEvents(events)[0].id).toBe("event-0");
    expect(normalizeCalendarEvents(events, { idPrefix: "agenda" })[0].id).toBe("agenda-0");
  });

  it("映射形态：标题按日期归组，并补一份等价事件供点击回传", () => {
    const [event] = normalizeCalendarEvents({ "2026-12-09": ["晨会", "评审"] });

    expect(event.id).toBe("2026-12-09-0");
    expect(event.title).toBe("晨会");
    expect(event.tone).toBe("primary");
    expect(event.source).toMatchObject({ date: "2026-12-09", title: "晨会" });
  });

  it("空输入返回空数组", () => {
    expect(normalizeCalendarEvents(undefined)).toEqual([]);
  });
});

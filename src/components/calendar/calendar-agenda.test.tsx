import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CalendarAgenda } from "./calendar-agenda";

const EVENTS = [
  {
    id: "checkin",
    date: "2026-12-24",
    title: "09:30 每日签到",
    tone: "warning" as const,
  },
  {
    id: "release",
    date: "2026-12-28",
    end: "2026-12-29",
    title: "版本发布",
    tone: "primary" as const,
  },
];

describe("CalendarAgenda", () => {
  it("按日期分组渲染事件并回传点击", async () => {
    const onEventClick = vi.fn();
    render(
      <CalendarAgenda
        defaultMonth={new Date(2026, 11, 1)}
        events={EVENTS}
        onEventClick={onEventClick}
      />,
    );

    expect(screen.getByText("2026 年 12 月")).toBeVisible();
    expect(screen.getByRole("button", { name: "2026-12-24" })).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: /09:30 每日签到/ }));

    expect(onEventClick).toHaveBeenCalledWith(expect.objectContaining({ id: "checkin" }));
  });

  it("跨天事件在覆盖的每一天都出现", () => {
    render(<CalendarAgenda defaultMonth={new Date(2026, 11, 1)} events={EVENTS} />);

    expect(screen.getByRole("button", { name: "2026-12-28" })).toBeVisible();
    expect(screen.getByRole("button", { name: "2026-12-29" })).toBeVisible();
    expect(screen.getAllByText("版本发布")).toHaveLength(2);
  });

  it("切换月份更新标题并回写", async () => {
    const onMonthChange = vi.fn();
    render(
      <CalendarAgenda
        month={new Date(2026, 11, 1)}
        onMonthChange={onMonthChange}
        events={EVENTS}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "下个月" }));

    expect(onMonthChange).toHaveBeenCalledOnce();
    expect((onMonthChange.mock.calls[0][0] as Date).getMonth()).toBe(0);
  });

  it("在其他月份点时今天会切回今天所在月", async () => {
    const today = new Date();
    const onMonthChange = vi.fn();
    render(
      <CalendarAgenda
        month={new Date(2020, 0, 1)}
        onMonthChange={onMonthChange}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "今天" }));

    expect(onMonthChange).toHaveBeenCalledOnce();
    const next = onMonthChange.mock.calls[0][0] as Date;
    expect(next.getFullYear()).toBe(today.getFullYear());
    expect(next.getMonth()).toBe(today.getMonth());
  });
});

import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { buildMonthGrid, Calendar } from "./calendar";

describe("buildMonthGrid", () => {
  it("总是 42 格，且首格为周一", () => {
    const days = buildMonthGrid(2026, 11);

    expect(days).toHaveLength(42);
    expect(days[0].getDay()).toBe(1);
  });
});

describe("Calendar", () => {
  it("点日期把值回写出去", async () => {
    const onSelect = vi.fn();
    render(<Calendar defaultMonth={new Date(2026, 11, 1)} onSelect={onSelect} />);

    await userEvent.click(screen.getByRole("button", { name: "2026-12-15" }));

    expect(onSelect).toHaveBeenCalledOnce();
    expect((onSelect.mock.calls[0][0] as Date).getDate()).toBe(15);
  });

  it("点下个月时标题跟着变", async () => {
    render(<Calendar defaultMonth={new Date(2026, 11, 1)} />);

    expect(screen.getByText("2026 年 12 月")).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "下个月" }));

    expect(screen.getByText("2027 年 01 月")).toBeVisible();
  });

  it("受控月份通过 onMonthChange 回写", async () => {
    const onMonthChange = vi.fn();
    render(<Calendar month={new Date(2026, 11, 1)} onMonthChange={onMonthChange} />);

    await userEvent.click(screen.getByRole("button", { name: "下个月" }));

    expect(onMonthChange).toHaveBeenCalledWith(new Date(2027, 0, 1));
  });

  it("方向键在日期格子之间移动焦点", async () => {
    render(<Calendar defaultMonth={new Date(2026, 11, 1)} />);
    const start = screen.getByRole("button", { name: "2026-12-15" });
    start.focus();

    await userEvent.keyboard("{ArrowRight}");

    expect(screen.getByRole("button", { name: "2026-12-16" })).toHaveFocus();
  });

  it("大日历展示跨天事件并可点击", async () => {
    const onEventClick = vi.fn();
    render(
      <Calendar
        size="lg"
        defaultMonth={new Date(2026, 11, 1)}
        events={[
          {
            id: "harvest",
            date: new Date(2026, 11, 13),
            end: new Date(2026, 11, 15),
            title: "海岛丰收祭",
            tone: "warning",
          },
        ]}
        onEventClick={onEventClick}
      />,
    );

    await userEvent.click(
      screen.getAllByRole("button", { name: "事件：海岛丰收祭" })[0],
    );

    expect(onEventClick).toHaveBeenCalledWith(
      expect.objectContaining({ id: "harvest", tone: "warning", title: "海岛丰收祭" }),
    );
  });

  it("区间日期带 data-in-range 标记", () => {
    render(
      <Calendar
        size="lg"
        defaultMonth={new Date(2026, 11, 1)}
        range={{ start: new Date(2026, 11, 14), end: new Date(2026, 11, 16) }}
      />,
    );

    expect(screen.getByRole("button", { name: "2026-12-15" })).toHaveAttribute(
      "data-in-range",
      "true",
    );
    expect(screen.getByRole("button", { name: "2026-12-13" })).not.toHaveAttribute(
      "data-in-range",
    );
  });

  it("事件超过最大轨道时显示溢出数量", () => {
    const day = new Date(2026, 11, 15);
    render(
      <Calendar
        size="lg"
        maxEventLanes={2}
        defaultMonth={new Date(2026, 11, 1)}
        events={[
          { date: day, title: "早会" },
          { date: day, title: "评审" },
          { date: day, title: "发布" },
        ]}
      />,
    );

    expect(screen.getByText("+1")).toBeVisible();
  });

  it("兼容旧的日期到 ReactNode 事件映射", () => {
    render(
      <Calendar
        defaultMonth={new Date(2026, 11, 1)}
        events={{ "2026-12-15": [<span key="release">发布 0.5.0</span>] }}
      />,
    );

    expect(
      screen.getByRole("button", { name: "2026-12-15，1 个事件" }),
    ).toBeVisible();
  });
});

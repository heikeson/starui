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
});

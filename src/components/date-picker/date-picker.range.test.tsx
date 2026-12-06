import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import dayjs from "dayjs";
import { DatePicker } from "./date-picker";

describe("DatePicker 范围与键盘", () => {
  it("range 两次点击回写排序后的区间", async () => {
    const onValueChange = vi.fn();
    render(<DatePicker mode="range" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox"));
    const month = dayjs().startOf("month");
    const first = month.add(9, "day").format("YYYY-MM-DD");
    const second = month.add(4, "day").format("YYYY-MM-DD");
    await userEvent.click(screen.getByRole("button", { name: first }));
    await userEvent.click(screen.getByRole("button", { name: second }));
    const last = onValueChange.mock.calls.at(-1)?.[0] as [Date, Date];
    expect(dayjs(last[0]).format("YYYY-MM-DD")).toBe(second);
    expect(dayjs(last[1]).format("YYYY-MM-DD")).toBe(first);
  });

  it("year 模式翻页移动 12 年", async () => {
    render(<DatePicker mode="year" />);
    await userEvent.click(screen.getByRole("combobox"));
    const year = new Date().getFullYear();
    expect(screen.getByText(`${year - 5} – ${year + 6}`)).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "下一页" }));
    expect(screen.getByText(`${year + 7} – ${year + 18}`)).toBeVisible();
  });

  it("方向键在日期格间移动焦点", async () => {
    render(<DatePicker />);
    await userEvent.click(screen.getByRole("combobox"));
    const month = dayjs().startOf("month");
    const start = screen.getByRole("button", { name: month.add(9, "day").format("YYYY-MM-DD") });
    start.focus();
    fireEvent.keyDown(start, { key: "ArrowRight" });
    expect(screen.getByRole("button", { name: month.add(10, "day").format("YYYY-MM-DD") })).toHaveFocus();
  });
});

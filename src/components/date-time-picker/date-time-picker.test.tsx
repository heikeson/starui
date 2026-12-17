import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DateTimePicker } from "./date-time-picker";

describe("DateTimePicker", () => {
  it("打开后把焦点移入日历格", async () => {
    render(<DateTimePicker label="选择日期时间" />);

    await userEvent.click(screen.getByRole("combobox", { name: "选择日期时间" }));

    const dialog = screen.getByRole("dialog", { name: "选择日期时间" });
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    expect(document.activeElement).toHaveAttribute("data-calendar-day");
  });

  it("点击触发器展开日期与时间面板", async () => {
    render(<DateTimePicker label="选择日期时间" />);

    await userEvent.click(screen.getByRole("combobox", { name: "选择日期时间" }));

    const dialog = screen.getByRole("dialog", { name: "选择日期时间" });
    expect(dialog).toBeVisible();
    expect(dialog.closest("[data-star-portal-scope]")?.parentElement).toBe(document.body);
    expect(screen.getByRole("group", { name: "时" })).toBeVisible();
    expect(screen.getByRole("group", { name: "分" })).toBeVisible();
  });

  it("一次选择日期和时间后提交 Date", async () => {
    const onValueChange = vi.fn();
    render(
      <DateTimePicker
        defaultValue={new Date(2026, 11, 1, 9, 30)}
        onValueChange={onValueChange}
        minuteStep={5}
        label="选择日期时间"
      />,
    );

    await userEvent.click(screen.getByRole("combobox", { name: "选择日期时间" }));
    await userEvent.click(screen.getByRole("button", { name: "2026-12-15" }));
    await userEvent.click(
      within(screen.getByRole("group", { name: "时" })).getByRole("button", { name: "10" }),
    );
    await userEvent.click(
      within(screen.getByRole("group", { name: "分" })).getByRole("button", { name: "45" }),
    );
    await userEvent.click(screen.getByRole("button", { name: "确定" }));

    const next = onValueChange.mock.calls[0][0] as Date;
    expect(next.getFullYear()).toBe(2026);
    expect(next.getMonth()).toBe(11);
    expect(next.getDate()).toBe(15);
    expect(next.getHours()).toBe(10);
    expect(next.getMinutes()).toBe(45);
  });

  it("format 含秒时渲染秒列", async () => {
    render(<DateTimePicker format="YYYY-MM-DD HH:mm:ss" label="选择日期时间" />);

    await userEvent.click(screen.getByRole("combobox", { name: "选择日期时间" }));

    expect(screen.getByRole("group", { name: "秒" })).toBeVisible();
  });

  it("禁止日期不可点击", async () => {
    render(
      <DateTimePicker
        defaultValue={new Date(2026, 11, 1, 9, 30)}
        disabledDate={(date) => date.getDate() === 15}
        label="选择日期时间"
      />,
    );

    await userEvent.click(screen.getByRole("combobox", { name: "选择日期时间" }));

    expect(screen.getByRole("button", { name: "2026-12-15" })).toBeDisabled();
  });

  it("清除按钮回写 undefined", async () => {
    const onValueChange = vi.fn();
    render(
      <DateTimePicker
        defaultValue={new Date(2026, 11, 1, 9, 30)}
        onValueChange={onValueChange}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "清除日期时间" }));

    expect(onValueChange).toHaveBeenCalledWith(undefined);
  });

  it("清除按钮不嵌在原生 button 里", () => {
    render(<DateTimePicker defaultValue={new Date(2026, 11, 1, 9, 30)} />);
    expect(
      screen.getByRole("button", { name: "清除日期时间" }).closest("button"),
    ).toBeNull();
  });

  it("disabled 阻止展开", async () => {
    render(<DateTimePicker disabled label="选择日期时间" />);

    await userEvent.click(screen.getByRole("combobox", { name: "选择日期时间" }));

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("默认关闭无限滚动，开启后时间列循环并跨段平移", async () => {
    const { unmount } = render(
      <DateTimePicker defaultValue={new Date(2026, 11, 1, 9, 30)} label="选择日期时间" />,
    );
    await userEvent.click(screen.getByRole("combobox", { name: "选择日期时间" }));

    const plainColumn = screen.getByRole("group", { name: "时" });
    const plainScroller = plainColumn.querySelector("[data-star-scroll]") as HTMLElement;
    expect(plainScroller).toHaveAttribute("data-time-infinite", "false");
    expect(within(plainColumn).getAllByRole("button")).toHaveLength(24);
    unmount();

    render(
      <DateTimePicker
        defaultValue={new Date(2026, 11, 1, 9, 30)}
        infiniteScroll
        label="选择日期时间"
      />,
    );
    await userEvent.click(screen.getByRole("combobox", { name: "选择日期时间" }));

    const column = screen.getByRole("group", { name: "时" });
    const scroller = column.querySelector("[data-star-scroll]") as HTMLElement;
    expect(scroller).toHaveAttribute("data-time-infinite", "true");
    // 三份列表里只有中间一份进入无障碍树
    expect(within(column).getAllByRole("button")).toHaveLength(24);
    expect(column.querySelectorAll("button")).toHaveLength(72);

    Object.defineProperty(scroller, "clientHeight", { configurable: true, value: 300 });
    scroller.scrollTop = 100;
    fireEvent.scroll(scroller);
    expect(scroller.scrollTop).toBe(820);

    scroller.scrollTop = 1700;
    fireEvent.scroll(scroller);
    expect(scroller.scrollTop).toBe(980);
  });

  it("根节点与触发器撑满容器且文本可截断", () => {
    const { container } = render(<DateTimePicker label="选择日期时间" />);
    const root = container.querySelector("[data-star-date-time-picker]") as HTMLElement;
    const trigger = screen.getByRole("combobox", { name: "选择日期时间" });

    expect(root).toHaveClass("w-full", "min-w-0");
    expect(trigger).toHaveClass("w-full", "min-w-0");
    expect(trigger.className).not.toContain("min-w-60");
    expect(screen.getByText("请选择日期时间")).toHaveClass("min-w-0", "flex-1", "truncate");
  });
});

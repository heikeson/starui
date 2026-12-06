import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DateTimePicker } from "./date-time-picker";

describe("DateTimePicker", () => {
  it("点击触发器展开日期与时间面板", async () => {
    render(<DateTimePicker label="选择日期时间" />);

    await userEvent.click(screen.getByRole("combobox", { name: "选择日期时间" }));

    const dialog = screen.getByRole("dialog", { name: "选择日期时间" });
    expect(dialog).toBeVisible();
    expect(dialog.parentElement).toBe(document.body);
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

  it("disabled 阻止展开", async () => {
    render(<DateTimePicker disabled label="选择日期时间" />);

    await userEvent.click(screen.getByRole("combobox", { name: "选择日期时间" }));

    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

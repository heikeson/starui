import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import dayjs from "dayjs";
import { DatePicker } from "./date-picker";

describe("DatePicker", () => {
  it("点击触发器展开面板", async () => {
    render(<DatePicker />);
    await userEvent.click(screen.getByRole("combobox", { name: "选择日期" }));
    expect(screen.getByRole("dialog", { name: "选择日期" })).toBeVisible();
  });

  it("打开后把焦点移入日历格，Esc 回焦到触发器", async () => {
    render(<DatePicker />);
    const trigger = screen.getByRole("combobox");
    await userEvent.click(trigger);

    const panel = screen.getByRole("dialog");
    await waitFor(() => expect(panel.contains(document.activeElement)).toBe(true));
    expect(document.activeElement).toHaveAttribute("data-date-cell");

    await userEvent.keyboard("{Escape}");
    expect(trigger).toHaveFocus();
  });

  it("面板 portal 到 body，不被预览舞台裁剪", async () => {
    render(<DatePicker />);
    await userEvent.click(screen.getByRole("combobox"));
    const panel = screen.getByRole("dialog");
    const host = panel.closest("[data-star-portal-scope]") as HTMLElement;

    expect(host.parentElement).toBe(document.body);
    expect(panel).toHaveAttribute("data-star-picker-panel");
  });

  it("空间足够时面板不加 maxHeight，避免外层滚动条", async () => {
    render(<DatePicker />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(screen.getByRole("dialog").style.maxHeight).toBe("");
  });

  it("选择日期回写值", async () => {
    const onValueChange = vi.fn();
    render(<DatePicker onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox", { name: "选择日期" }));
    const today = dayjs().format("YYYY-MM-DD");
    await userEvent.click(screen.getByRole("button", { name: today }));
    expect(onValueChange).toHaveBeenCalledWith(expect.any(Date));
  });

  it("受控值按 format 展示", () => {
    render(<DatePicker value={new Date(2026, 11, 6)} format="MM/DD" />);
    expect(screen.getByRole("combobox")).toHaveTextContent("12/06");
  });

  it("month 模式选择月份", async () => {
    const onValueChange = vi.fn();
    render(<DatePicker mode="month" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(screen.getByRole("button", { name: "3 月" }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect((onValueChange.mock.calls[0][0] as Date).getMonth()).toBe(2);
  });

  it("year 模式选择年份", async () => {
    const onValueChange = vi.fn();
    render(<DatePicker mode="year" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox"));
    const year = new Date().getFullYear();
    await userEvent.click(screen.getByRole("button", { name: String(year) }));
    expect((onValueChange.mock.calls[0][0] as Date).getFullYear()).toBe(year);
  });

  it("disabledDate 禁用日期", async () => {
    render(<DatePicker disabledDate={(date) => date.getDate() === 15} />);
    await userEvent.click(screen.getByRole("combobox"));
    const target = dayjs().date(15).format("YYYY-MM-DD");
    expect(screen.getByRole("button", { name: target })).toBeDisabled();
  });

  it("清空按钮回写 undefined", async () => {
    const onValueChange = vi.fn();
    render(<DatePicker value={new Date(2026, 0, 1)} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "清除日期" }));
    expect(onValueChange).toHaveBeenCalledWith(undefined);
  });

  it("清除按钮不嵌在原生 button 里", () => {
    // 触发器曾是 <button>，清除控件作为它的后代违反 HTML 内容模型
    render(<DatePicker value={new Date(2026, 0, 1)} />);
    const clear = screen.getByRole("button", { name: "清除日期" });
    expect(clear.closest("button")).toBeNull();
  });

  it("自定义 footer 替换内置操作", async () => {
    render(<DatePicker footer={<button type="button">自定义</button>} />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(screen.getByRole("button", { name: "自定义" })).toBeVisible();
    expect(screen.queryByRole("button", { name: "今天" })).toBeNull();
  });

  it("range 模式并排两个月", async () => {
    render(<DatePicker mode="range" />);
    await userEvent.click(screen.getByRole("combobox"));
    const current = dayjs().format("YYYY 年 MM 月");
    const next = dayjs().add(1, "month").format("YYYY 年 MM 月");
    expect(screen.getByText(current)).toBeVisible();
    expect(screen.getByText(next)).toBeVisible();
  });

  it("Esc 关闭面板", async () => {
    render(<DatePicker />);
    const trigger = screen.getByRole("combobox");
    await userEvent.click(trigger);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("根节点与触发器撑满容器且文本可截断", () => {
    const { container } = render(<DatePicker label="日期" />);
    const root = container.querySelector("[data-star-date-picker]") as HTMLElement;
    const trigger = screen.getByRole("combobox", { name: "日期" });

    expect(root).toHaveClass("w-full", "min-w-0");
    expect(trigger).toHaveClass("w-full", "min-w-0");
    expect(trigger.className).not.toContain("min-w-52");
    expect(screen.getByText("请选择日期")).toHaveClass("min-w-0", "flex-1", "truncate");
  });
});

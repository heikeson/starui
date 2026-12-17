import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TimePicker } from "./time-picker";

describe("TimePicker", () => {
  it("点击触发器展开面板", async () => {
    render(<TimePicker />);
    await userEvent.click(screen.getByRole("combobox", { name: "选择时间" }));
    expect(screen.getByRole("dialog", { name: "选择时间" })).toBeVisible();
  });

  it("打开后聚焦当前选中的时间项", async () => {
    render(<TimePicker defaultValue="10:30" />);
    await userEvent.click(screen.getByRole("combobox"));

    const panel = screen.getByRole("dialog");
    await waitFor(() => expect(panel.contains(document.activeElement)).toBe(true));
    expect(document.activeElement).toHaveAttribute("data-time-value");
  });

  it("面板 portal 到 body，不被预览舞台裁剪", async () => {
    render(<TimePicker />);
    await userEvent.click(screen.getByRole("combobox"));
    const panel = screen.getByRole("dialog");
    const host = panel.closest("[data-star-portal-scope]") as HTMLElement;

    expect(host.parentElement).toBe(document.body);
    expect(panel).toHaveAttribute("data-star-picker-panel");
  });

  it("空间足够时面板不加 maxHeight，避免外层滚动条", async () => {
    render(<TimePicker />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(screen.getByRole("dialog").style.maxHeight).toBe("");
  });

  it("默认渲染时与分两列", async () => {
    render(<TimePicker />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(screen.getByRole("group", { name: "时" })).toBeVisible();
    expect(screen.getByRole("group", { name: "分" })).toBeVisible();
    expect(screen.queryByRole("group", { name: "秒" })).toBeNull();
  });

  it("format 含秒时渲染三列", async () => {
    render(<TimePicker format="HH:mm:ss" />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(screen.getByRole("group", { name: "秒" })).toBeVisible();
  });

  it("选择分钟并确认", async () => {
    const onValueChange = vi.fn();
    render(<TimePicker defaultValue="09:00" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(within(screen.getByRole("group", { name: "分" })).getByRole("button", { name: "15" }));
    await userEvent.click(screen.getByRole("button", { name: "确定" }));
    expect(onValueChange).toHaveBeenCalledWith("09:15");
  });

  it("step=15 只渲染四档分钟", async () => {
    render(<TimePicker step={15} />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(within(screen.getByRole("group", { name: "分" })).getAllByRole("button")).toHaveLength(4);
  });

  it("此刻回填当前时间", async () => {
    render(<TimePicker />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(screen.getByRole("button", { name: "此刻" }));
    const hour = String(new Date().getHours()).padStart(2, "0");
    expect(within(screen.getByRole("group", { name: "时" })).getByRole("button", { name: hour })).toHaveAttribute("aria-pressed", "true");
  });

  it("clearable 清空值", async () => {
    const onValueChange = vi.fn();
    render(<TimePicker defaultValue="08:30" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "清除时间" }));
    expect(onValueChange).toHaveBeenCalledWith("");
  });

  it("清除按钮不嵌在原生 button 里", () => {
    render(<TimePicker defaultValue="08:30" />);
    expect(screen.getByRole("button", { name: "清除时间" }).closest("button")).toBeNull();
  });

  it("disabled 阻止展开", async () => {
    render(<TimePicker disabled />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("Esc 关闭面板", async () => {
    render(<TimePicker />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("infiniteScroll 默认关闭，开启后渲染三份时间列", async () => {
    const { unmount } = render(<TimePicker />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(
      screen.getByRole("group", { name: "时" }).querySelector("[data-star-scroll]"),
    ).toHaveAttribute("data-time-column");
    unmount();

    render(<TimePicker infiniteScroll />);
    await userEvent.click(screen.getByRole("combobox"));
    const column = screen.getByRole("group", { name: "时" });
    expect(column.querySelector("[data-star-scroll]")).toHaveAttribute(
      "data-time-infinite",
      "true",
    );
    expect(column.querySelectorAll("button")).toHaveLength(72);
  });

  it("根节点与触发器撑满容器且文本可截断", () => {
    const { container } = render(<TimePicker label="时间" />);
    const root = container.querySelector("[data-star-time-picker]") as HTMLElement;
    const trigger = screen.getByRole("combobox", { name: "时间" });

    expect(root).toHaveClass("w-full", "min-w-0");
    expect(trigger).toHaveClass("w-full", "min-w-0");
    expect(trigger.className).not.toContain("min-w-44");
    expect(screen.getByText("请选择时间")).toHaveClass("min-w-0", "flex-1", "truncate");
  });
});

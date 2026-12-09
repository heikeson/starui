import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { Tooltip } from "./tooltip";

describe("Tooltip", () => {
  it("渲染提示内容", () => {
    render(<Tooltip content="说明"><button type="button">触发</button></Tooltip>);
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveTextContent("说明");
  });

  it("hover 时显示", () => {
    render(<Tooltip content="说明"><button type="button">触发</button></Tooltip>);
    fireEvent.mouseEnter(screen.getByRole("button", { name: "触发" }));
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass("opacity-100");
  });

  it("移出后隐藏", () => {
    render(<Tooltip content="说明"><button type="button">触发</button></Tooltip>);
    const trigger = screen.getByRole("button", { name: "触发" });
    fireEvent.mouseEnter(trigger);
    fireEvent.mouseLeave(trigger);
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass("opacity-0");
  });

  it("click 触发切换", () => {
    render(<Tooltip trigger="click" content="说明"><button type="button">触发</button></Tooltip>);
    fireEvent.click(screen.getByRole("button", { name: "触发" }));
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass("opacity-100");
    fireEvent.click(screen.getByRole("button", { name: "触发" }));
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass("opacity-0");
  });

  it("focus 触发", () => {
    render(<Tooltip trigger="focus" content="说明"><button type="button">触发</button></Tooltip>);
    fireEvent.focus(screen.getByRole("button", { name: "触发" }));
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass("opacity-100");
  });

  it("触摸按下显示，松手后保留再淡出", () => {
    vi.useFakeTimers();
    try {
      render(
        <Tooltip content="说明" touchHold={800}>
          <button type="button">触发</button>
        </Tooltip>,
      );
      const trigger = screen.getByRole("button", { name: "触发" });
      fireEvent.touchStart(trigger, { touches: [{ clientX: 4, clientY: 6 }] });
      expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass("opacity-100");

      fireEvent.touchEnd(trigger);
      expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass("opacity-100");

      act(() => vi.advanceTimersByTime(900));
      expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass("opacity-0");
    } finally {
      vi.useRealTimers();
    }
  });

  it("light 变体输出标记", () => {
    render(<Tooltip variant="light" content="说明"><span>触发</span></Tooltip>);
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveAttribute("data-variant", "light");
  });

  it("maxWidth 写入样式", () => {
    render(<Tooltip content="说明" maxWidth="8rem"><span>触发</span></Tooltip>);
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveStyle({ maxWidth: "8rem" });
  });

  it("side=left 使用左侧定位", () => {
    render(<Tooltip side="left" content="说明"><span>触发</span></Tooltip>);
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveClass("right-full");
  });

  it("收起时从无障碍树隐藏，展开后恢复", () => {
    render(<Tooltip content="说明"><span>触发</span></Tooltip>);
    const tip = screen.getByRole("tooltip", { hidden: true });

    expect(tip).toHaveAttribute("aria-hidden", "true");

    fireEvent.mouseEnter(screen.getByText("触发"));
    expect(tip).not.toHaveAttribute("aria-hidden");
  });
});

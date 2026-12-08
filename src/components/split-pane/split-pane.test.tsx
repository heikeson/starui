import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SplitPane } from "./split-pane";

describe("SplitPane", () => {
  it("暴露分隔条语义，并支持方向键调整与结束回调", () => {
    const onValueChange = vi.fn();
    const onResizeEnd = vi.fn();
    render(
      <SplitPane
        first={<span>左侧</span>}
        second={<span>右侧</span>}
        onValueChange={onValueChange}
        onResizeEnd={onResizeEnd}
      />,
    );

    const divider = screen.getByRole("separator", { name: "调整分栏大小" });
    expect(divider).toHaveAttribute("aria-orientation", "vertical");
    expect(divider).toHaveAttribute("aria-valuenow", "50");

    fireEvent.keyDown(divider, { key: "ArrowRight" });

    expect(onValueChange).toHaveBeenLastCalledWith(52);
    expect(onResizeEnd).toHaveBeenLastCalledWith(52);
    expect(divider).toHaveAttribute("aria-valuenow", "52");
  });

  it("支持 Home / End 边界、双击复位与纵向方向", () => {
    render(
      <SplitPane
        orientation="vertical"
        defaultValue={60}
        resetValue={40}
        min={20}
        max={80}
        first="上"
        second="下"
      />,
    );

    const divider = screen.getByRole("separator");
    expect(divider).toHaveAttribute("aria-orientation", "horizontal");

    fireEvent.keyDown(divider, { key: "Home" });
    expect(divider).toHaveAttribute("aria-valuenow", "20");

    fireEvent.keyDown(divider, { key: "End" });
    expect(divider).toHaveAttribute("aria-valuenow", "80");

    fireEvent.doubleClick(divider);
    expect(divider).toHaveAttribute("aria-valuenow", "40");
  });

  it("禁用时不进入 Tab 顺序", () => {
    render(<SplitPane disabled first="A" second="B" />);
    const divider = screen.getByRole("separator");

    expect(divider).toHaveAttribute("tabindex", "-1");
    expect(divider).toHaveAttribute("aria-disabled", "true");
  });

  it("支持分隔条尺寸、关闭键盘与关闭双击复位", () => {
    render(
      <SplitPane
        orientation="vertical"
        dividerSize={14}
        keyboardResizable={false}
        resetOnDoubleClick={false}
        defaultValue={60}
        first="A"
        second="B"
      />,
    );
    const divider = screen.getByRole("separator");

    expect(divider).toHaveStyle({ height: "14px" });
    expect(divider).toHaveAttribute("tabindex", "-1");
    fireEvent.doubleClick(divider);
    expect(divider).toHaveAttribute("aria-valuenow", "60");
  });
});

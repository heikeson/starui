import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SplitPaneMobile } from "./split-pane-mobile";

describe("SplitPaneMobile", () => {
  it("默认展示第一栏，两栏都保持挂载", () => {
    render(
      <SplitPaneMobile
        first={<div>文件面板</div>}
        second={<div>预览面板</div>}
      />,
    );

    expect(screen.getByRole("tab", { name: "文件" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("文件面板")).toBeVisible();
    expect(screen.getByText("预览面板")).not.toBeVisible();
  });

  it("点击标签切换面板并回传", async () => {
    const onValueChange = vi.fn();
    render(
      <SplitPaneMobile
        first={<div>文件面板</div>}
        second={<div>预览面板</div>}
        firstLabel="源码"
        secondLabel="效果"
        onValueChange={onValueChange}
      />,
    );

    await userEvent.click(screen.getByRole("tab", { name: "效果" }));

    expect(onValueChange).toHaveBeenCalledWith("second");
    expect(screen.getByText("预览面板")).toBeVisible();
    expect(screen.getByText("文件面板")).not.toBeVisible();
  });

  it("方向键在两个面板之间移动焦点", async () => {
    render(
      <SplitPaneMobile
        defaultValue="second"
        first={<div>文件面板</div>}
        second={<div>预览面板</div>}
      />,
    );

    const firstTab = screen.getByRole("tab", { name: "文件" });
    const secondTab = screen.getByRole("tab", { name: "预览" });
    secondTab.focus();
    await userEvent.keyboard("{ArrowLeft}");

    expect(firstTab).toHaveFocus();
    expect(firstTab).toHaveAttribute("aria-selected", "true");
  });

  it("showTabs=false 时直接展示激活面板", () => {
    render(
      <SplitPaneMobile
        showTabs={false}
        first={<div>文件面板</div>}
        second={<div>预览面板</div>}
      />,
    );

    expect(screen.queryByRole("tablist")).toBeNull();
    expect(screen.getByText("文件面板")).toBeVisible();
  });
});

import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SpotlightCard } from "./spotlight-card";

function rect(): DOMRect {
  return { left: 10, top: 20, width: 200, height: 100, right: 210, bottom: 120, x: 10, y: 20, toJSON: () => ({}) };
}

describe("SpotlightCard", () => {
  it("渲染内容", () => {
    render(<SpotlightCard><span>内容</span></SpotlightCard>);
    expect(screen.getByText("内容")).toBeVisible();
  });

  it("指针移动写入坐标", () => {
    const { container } = render(<SpotlightCard>内容</SpotlightCard>);
    const node = container.firstElementChild as HTMLElement;
    vi.spyOn(node, "getBoundingClientRect").mockReturnValue(rect());
    fireEvent(node, new MouseEvent("pointermove", { bubbles: true, clientX: 60, clientY: 50 }));
    expect(node.style.getPropertyValue("--star-spot-x")).toBe("50.0px");
    expect(node.style.getPropertyValue("--star-spot-y")).toBe("30.0px");
    expect(node).toHaveAttribute("data-spot", "true");
  });

  it("移出后移除 data-spot", () => {
    const { container } = render(<SpotlightCard>内容</SpotlightCard>);
    const node = container.firstElementChild as HTMLElement;
    vi.spyOn(node, "getBoundingClientRect").mockReturnValue(rect());
    fireEvent(node, new MouseEvent("pointermove", { bubbles: true, clientX: 60, clientY: 50 }));
    fireEvent.pointerLeave(node);
    expect(node).not.toHaveAttribute("data-spot");
  });

  it("animated=false 不渲染聚光层", () => {
    const { container } = render(<SpotlightCard animated={false}>内容</SpotlightCard>);
    expect(container.querySelectorAll("span[aria-hidden='true']")).toHaveLength(0);
  });

  it("intensity 写入 data 标记", () => {
    const { container } = render(<SpotlightCard intensity="strong">内容</SpotlightCard>);
    expect(container.firstElementChild).toHaveAttribute("data-intensity", "strong");
  });

  it("自定义 radius 进入渐变", () => {
    const { container } = render(<SpotlightCard radius={180}>内容</SpotlightCard>);
    const layer = container.querySelector("span[aria-hidden='true']") as HTMLElement;
    expect(layer.style.background).toContain("180px");
  });

  it("透传 className", () => {
    const { container } = render(<SpotlightCard className="custom-spot">内容</SpotlightCard>);
    expect(container.firstElementChild).toHaveClass("custom-spot");
  });
});

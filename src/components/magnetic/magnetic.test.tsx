import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Magnetic } from "./magnetic";

function rect(): DOMRect {
  return { left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100, x: 0, y: 0, toJSON: () => ({}) };
}

describe("Magnetic", () => {
  it("预设强度写入 data 标记", () => {
    const { container } = render(<Magnetic strength="strong"><span>磁</span></Magnetic>);
    expect(container.firstElementChild).toHaveAttribute("data-strength", "strong");
  });

  it("数字强度也透传", () => {
    const { container } = render(<Magnetic strength={0.42}><span>磁</span></Magnetic>);
    expect(container.firstElementChild).toHaveAttribute("data-strength", "0.42");
  });

  it("指针移动产生位移", async () => {
    const { container } = render(<Magnetic><span>磁</span></Magnetic>);
    const node = container.firstElementChild as HTMLElement;
    vi.spyOn(node, "getBoundingClientRect").mockReturnValue(rect());
    fireEvent.pointerMove(node, { clientX: 90, clientY: 80 });
    await waitFor(() => expect(node.style.transform).toContain("translate3d"));
  });

  it("指针移出后归位", async () => {
    const { container } = render(<Magnetic><span>磁</span></Magnetic>);
    const node = container.firstElementChild as HTMLElement;
    vi.spyOn(node, "getBoundingClientRect").mockReturnValue(rect());
    fireEvent.pointerMove(node, { clientX: 90, clientY: 80 });
    await waitFor(() => expect(node.style.transform).not.toBe(""));
    fireEvent.pointerLeave(node);
    expect(node.style.transform).toBe("");
  });

  it("animated=false 不产生位移", async () => {
    const { container } = render(<Magnetic animated={false}><span>磁</span></Magnetic>);
    const node = container.firstElementChild as HTMLElement;
    vi.spyOn(node, "getBoundingClientRect").mockReturnValue(rect());
    fireEvent.pointerMove(node, { clientX: 90, clientY: 80 });
    await new Promise((resolve) => window.setTimeout(resolve, 30));
    expect(node.style.transform).toBe("");
  });

  it("透传 className", () => {
    const { container } = render(<Magnetic className="custom-magnetic"><span>磁</span></Magnetic>);
    expect(container.firstElementChild).toHaveClass("custom-magnetic");
  });

  it("渲染子节点", () => {
    render(<Magnetic><span>内容</span></Magnetic>);
    expect(screen.getByText("内容")).toBeVisible();
  });
});

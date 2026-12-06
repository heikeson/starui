import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ScrollArea } from "./scroll-area";

describe("ScrollArea", () => {
  it("默认纵向滚动并挂上库的滚动条标记", () => {
    const { container } = render(
      <ScrollArea maxHeight="12rem">
        <p>内容</p>
      </ScrollArea>,
    );
    const root = container.querySelector("[data-star-scroll]");

    expect(screen.getByText("内容")).toBeVisible();
    expect(root).toHaveClass("overflow-y-auto");
    expect(root).not.toHaveClass("overscroll-contain");
    expect(root).toHaveStyle({ maxHeight: "12rem" });
  });

  it("显式 contain 时阻止滚动链传到外层", () => {
    const { container } = render(<ScrollArea contain>内容</ScrollArea>);

    expect(container.querySelector("[data-star-scroll]")).toHaveClass("overscroll-contain");
  });

  it("可切换横竖双向", () => {
    const { container } = render(<ScrollArea orientation="both">内容</ScrollArea>);

    const root = container.querySelector("[data-star-scroll]");
    expect(root).toHaveClass("overflow-auto");
    expect(root).toHaveAttribute("data-orientation", "both");
  });

  it("横向滚动可聚焦并挂上方向标记", () => {
    const { container } = render(<ScrollArea orientation="horizontal">内容</ScrollArea>);
    const root = container.querySelector("[data-star-scroll]");

    expect(root).toHaveClass("overflow-x-auto");
    expect(root).toHaveClass("overflow-y-clip");
    expect(root).toHaveAttribute("data-orientation", "horizontal");
    expect(root).toHaveAttribute("tabindex", "0");
  });

  it("双向 fade 同时遮罩横纵边缘", () => {
    const { container } = render(
      <ScrollArea orientation="both" fade>
        内容
      </ScrollArea>,
    );
    const root = container.querySelector("[data-star-scroll]") as HTMLElement;

    expect(root.style.maskImage).toContain("to right");
    expect(root.style.maskImage).toContain("to bottom");
    expect(root.style.maskComposite).toBe("intersect");
  });
});

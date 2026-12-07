import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Stack } from "./stack";

describe("Stack", () => {
  it("按方向与对齐组合布局，并把间距写成 style", () => {
    const { container } = render(
      <Stack direction="row" gap="xl" align="center" justify="between" fullWidth>
        <span>A</span>
        <span>B</span>
      </Stack>,
    );

    const stack = container.firstElementChild as HTMLElement;
    expect(stack).toHaveAttribute("data-direction", "row");
    expect(stack).toHaveClass("flex-row");
    expect(stack).toHaveClass("items-center");
    expect(stack).toHaveClass("justify-between");
    expect(stack.style.gap).toBe("var(--star-space-8)");
  });

  it("支持任意间距与语义元素", () => {
    render(
      <Stack as="nav" gap="13px" aria-label="快捷入口">
        <span>项目</span>
      </Stack>,
    );

    const nav = screen.getByRole("navigation", { name: "快捷入口" });
    expect(nav).toHaveAttribute("data-star-stack");
    expect((nav as HTMLElement).style.gap).toBe("13px");
  });

  it("inline / wrap 切换显示形态", () => {
    const { container } = render(
      <Stack inline wrap>
        <span>A</span>
      </Stack>,
    );
    expect(container.firstElementChild).toHaveClass("inline-flex");
    expect(container.firstElementChild).toHaveClass("flex-wrap");
  });
});

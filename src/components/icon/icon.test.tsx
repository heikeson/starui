import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Icon } from "./icon";

describe("Icon", () => {
  it("尺寸、线宽与语气落到 svg 与类名", () => {
    const { container } = render(
      <Icon size={24} strokeWidth={2} tone="danger">
        <path d="M4 12h16" />
      </Icon>,
    );
    const svg = container.querySelector("svg") as SVGSVGElement;
    expect(svg).toHaveAttribute("width", "24");
    expect(svg).toHaveAttribute("height", "24");
    expect(svg).toHaveAttribute("stroke-width", "2");
    expect(container.firstElementChild).toHaveClass("text-[var(--star-danger)]");
  });

  it("label 提供可访问名称，否则装饰隐藏", () => {
    const { rerender } = render(<Icon label="关闭"><path d="M6 6l12 12" /></Icon>);
    expect(screen.getByRole("img", { name: "关闭" })).toBeVisible();
    rerender(<Icon><path d="M6 6l12 12" /></Icon>);
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("spin 添加旋转类", () => {
    const { container } = render(<Icon spin><path d="M12 3v18" /></Icon>);
    expect(container.firstElementChild).toHaveClass("animate-spin");
  });
});

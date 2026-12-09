import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { CheckGlyph, ChevronGlyph, CloseGlyph } from "./glyphs";

describe("内部字形", () => {
  it("关闭字形只有一条路径，线宽与类名可覆盖", () => {
    const { container } = render(<CloseGlyph className="size-4" strokeWidth={2.2} />);
    const svg = container.querySelector("svg");

    expect(container.querySelectorAll("path")).toHaveLength(1);
    expect(container.querySelector("path")).toHaveAttribute("d", "m6 6 12 12M18 6 6 18");
    expect(svg).toHaveAttribute("stroke-width", "2.2");
    expect(svg).toHaveClass("size-4");
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("勾选字形默认线宽 2", () => {
    const { container } = render(<CheckGlyph className="size-3" />);
    const svg = container.querySelector("svg");

    expect(container.querySelector("path")).toHaveAttribute("d", "m5 12.5 4.5 4.5L19 7.5");
    expect(svg).toHaveAttribute("stroke-width", "2");
  });

  it("箭头按方向切换路径", () => {
    const left = render(<ChevronGlyph direction="left" />);
    expect(left.container.querySelector("path")).toHaveAttribute("d", "m14.5 6.5-5.5 5.5 5.5 5.5");
    left.unmount();

    const right = render(<ChevronGlyph direction="right" />);
    expect(right.container.querySelector("path")).toHaveAttribute("d", "m9.5 6.5 5.5 5.5-5.5 5.5");
  });
});

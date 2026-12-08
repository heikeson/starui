import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { DotPattern } from "./dot-pattern";

describe("DotPattern", () => {
  it("按传入间距生成 pattern 并默认渐隐", () => {
    const { container } = render(<DotPattern width={20} height={24} cr={1.5} />);
    const svg = container.querySelector("[data-star-dot-pattern]") as SVGSVGElement;
    const pattern = svg.querySelector("pattern") as SVGPatternElement;

    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(pattern).toHaveAttribute("width", "20");
    expect(pattern).toHaveAttribute("height", "24");
    expect(pattern.querySelector("circle")).toHaveAttribute("r", "1.5");
    expect(svg.style.maskImage).toContain("radial-gradient");
  });

  it("fade=false 时不写遮罩", () => {
    const { container } = render(<DotPattern fade={false} />);
    const svg = container.querySelector("[data-star-dot-pattern]") as SVGSVGElement;

    expect(svg.style.maskImage).toBe("");
  });

  it("glow 打开时多一层光晕", () => {
    const { container, rerender } = render(<DotPattern />);
    expect(container.querySelector("[data-star-dot-halo]")).toBeNull();

    rerender(<DotPattern glow />);
    expect(container.querySelector("[data-star-dot-halo]")).not.toBeNull();
  });
});

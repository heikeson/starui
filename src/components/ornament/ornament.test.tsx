import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Ornament } from "./ornament";
import { OrnamentDefs, STAR_LIQUID_FILTER_ID } from "./ornament-defs";

describe("Ornament", () => {
  it("输出稳定钩子与默认形态", () => {
    const { container } = render(<Ornament />);
    const root = container.querySelector("[data-star-ornament]") as HTMLElement;

    expect(root).toHaveAttribute("data-kind", "sparkle");
    expect(root).toHaveAttribute("data-placement", "top-right");
    expect(root).toHaveAttribute("data-size", "md");
    expect(root).toHaveAttribute("data-animated", "false");
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root.querySelector("[data-star-ornament-svg] svg")).not.toBeNull();
  });

  it("按形态与落点应用类名，可覆盖旋转与颜色", () => {
    const { container } = render(
      <Ornament kind="tape" placement="top" size="lg" rotate={12} color="tomato" animated />,
    );
    const root = container.querySelector("[data-star-ornament]") as HTMLElement;

    expect(root).toHaveAttribute("data-kind", "tape");
    expect(root).toHaveAttribute("data-animated", "true");
    expect(root.className).toContain("h-6");
    expect(root.className).toContain("-top-2");
    expect(root.className).toContain("star-ornament-float");
    expect(root.style.rotate).toBe("12deg");
    expect(root.style.color).toBe("tomato");
  });

  it("允许用 children 替换内置图形", () => {
    const { container } = render(<Ornament kind="pin">自定义</Ornament>);
    const svgSlot = container.querySelector("[data-star-ornament-svg]") as HTMLElement;

    expect(svgSlot).toHaveTextContent("自定义");
    expect(svgSlot.querySelector("svg")).toBeNull();
  });

  it("同形态多实例的 pattern id 不重复，引用保持有效", () => {
    const { container } = render(
      <>
        <Ornament kind="halftone" />
        <Ornament kind="halftone" />
        <Ornament kind="dots" />
        <Ornament kind="dots" />
      </>,
    );
    const patterns = [...container.querySelectorAll("pattern")];
    const ids = patterns.map((pattern) => pattern.id);

    expect(patterns).toHaveLength(4);
    expect(new Set(ids).size).toBe(ids.length);

    const refs = [...container.querySelectorAll("[fill]")]
      .map((node) => node.getAttribute("fill")!)
      .filter((fill) => fill.startsWith("url(#"))
      .map((fill) => fill.slice(5, -1));
    expect(refs).toHaveLength(4);
    for (const ref of refs) expect(ids).toContain(ref);
  });
});

describe("OrnamentDefs", () => {
  it("默认输出液态玻璃折射滤镜", () => {
    const { container } = render(<OrnamentDefs />);
    const defs = container.querySelector("[data-star-ornament-defs]");

    expect(defs).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector(`filter#${STAR_LIQUID_FILTER_ID}`)).not.toBeNull();
    expect(container.querySelector("filter feTurbulence")).not.toBeNull();
  });

  it("liquid=false 时只保留纹理定义", () => {
    const { container } = render(<OrnamentDefs liquid={false} />);

    expect(container.querySelector(`filter#${STAR_LIQUID_FILTER_ID}`)).toBeNull();
    expect(container.querySelector("pattern")).not.toBeNull();
  });
});

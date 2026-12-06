import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Background, backgroundImage } from "./background";

describe("Background", () => {
  it("图案与密度写入 data 标记", () => {
    const { container } = render(<Background pattern="grid" density="dense" />);
    const node = container.firstElementChild as HTMLElement;
    expect(node).toHaveAttribute("data-pattern", "grid");
    expect(node).toHaveAttribute("data-density", "dense");
    expect(node).toHaveAttribute("data-fade", "none");
    expect(node).toHaveAttribute("aria-hidden", "true");
  });

  it("grid 密度进入 backgroundSize", () => {
    const style = backgroundImage("grid", "sparse");
    expect(style.backgroundSize).toBe("24px 24px");
  });

  it("dot / ray / gradient 各自生成背景图", () => {
    expect(backgroundImage("dot", "medium").backgroundImage).toContain("radial-gradient");
    expect(backgroundImage("ray", "medium").backgroundImage).toContain("repeating-linear-gradient");
    expect(backgroundImage("gradient", "medium").backgroundImage).toContain("radial-gradient");
  });

  it("fade 写入遮罩", () => {
    const { container } = render(<Background fade="radial" />);
    const node = container.firstElementChild as HTMLElement;
    expect(node).toHaveAttribute("data-fade", "radial");
    expect(node.style.maskImage).toContain("radial-gradient");
  });

  it("自定义 style 与 className 透传", () => {
    const { container } = render(<Background className="custom-bg" style={{ opacity: 0.5 }} />);
    expect(container.firstElementChild).toHaveClass("custom-bg");
    expect((container.firstElementChild as HTMLElement).style.opacity).toBe("0.5");
  });
});

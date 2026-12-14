import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ShimmerText } from "./shimmer-text";

describe("ShimmerText", () => {
  it("渲染文字并带上流光标记与时长变量", () => {
    const { container } = render(<ShimmerText duration={3}>构建中</ShimmerText>);
    const root = container.querySelector<HTMLElement>("[data-star-shimmer-text]");

    expect(screen.getByText("构建中")).toBeVisible();
    expect(root?.style.getPropertyValue("--star-shimmer-duration")).toBe("3s");
  });

  it("animated 为 false 时写出关闭标记", () => {
    const { container } = render(<ShimmerText animated={false}>构建中</ShimmerText>);

    expect(container.querySelector("[data-star-shimmer-text]")).toHaveAttribute(
      "data-animated",
      "false",
    );
  });

  it("支持 glow 形态、方向与自定义高光变量", () => {
    const { container } = render(
      <ShimmerText variant="glow" direction="right" highlight="rgb(1 2 3)">
        加载中
      </ShimmerText>,
    );
    const root = container.querySelector<HTMLElement>("[data-star-shimmer-text]");

    expect(root).toHaveAttribute("data-variant", "glow");
    expect(root).toHaveAttribute("data-direction", "right");
    expect(root?.style.getPropertyValue("--star-shimmer-highlight")).toBe("rgb(1 2 3)");
  });
});

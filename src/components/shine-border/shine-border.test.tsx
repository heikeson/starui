import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ShineBorder } from "./shine-border";

describe("ShineBorder", () => {
  it("渲染光带层与不透明的内层遮罩", () => {
    const { container } = render(
      <ShineBorder>
        <p>内容</p>
      </ShineBorder>,
    );

    expect(container.querySelector("[data-star-shine-layer]")).not.toBeNull();
    expect(container.querySelector("[data-star-shine-inner]")).not.toBeNull();
    expect(screen.getByText("内容")).toBeVisible();
  });

  it("颜色、宽度、时长与圆角写进 CSS 变量", () => {
    const { container } = render(
      <ShineBorder color="var(--star-danger)" duration={6} borderWidth={2} radius="12px">
        <p>内容</p>
      </ShineBorder>,
    );
    const root = container.querySelector<HTMLElement>("[data-star-shine-border]");

    expect(root?.style.getPropertyValue("--star-shine-color")).toBe("var(--star-danger)");
    expect(root?.style.getPropertyValue("--star-shine-width")).toBe("2px");
    expect(root?.style.getPropertyValue("--star-shine-duration")).toBe("6s");
    expect(root?.style.getPropertyValue("--star-shine-radius")).toBe("12px");
  });

  it("animated 为 false 时写出关闭标记", () => {
    const { container } = render(
      <ShineBorder animated={false}>
        <p>内容</p>
      </ShineBorder>,
    );

    expect(container.querySelector("[data-star-shine-border]")).toHaveAttribute(
      "data-animated",
      "false",
    );
  });
});

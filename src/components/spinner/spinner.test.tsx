import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Spinner } from "./spinner";

describe("Spinner", () => {
  it("默认带加载文案", () => {
    render(<Spinner />);
    expect(screen.getByRole("status", { name: "加载中" })).toBeVisible();
  });

  it("size=sm 使用小尺寸", () => {
    const { container } = render(<Spinner size="sm" />);
    expect(container.firstElementChild).toHaveClass("size-3.5");
  });

  it("size 传数字时按 px 写宽高", () => {
    const { container } = render(<Spinner size={18} />);
    expect(container.firstElementChild).toHaveStyle({ width: "18px", height: "18px" });
  });

  it("tone=primary 使用主色", () => {
    const { container } = render(<Spinner tone="primary" />);
    expect(container.firstElementChild).toHaveClass("text-[var(--star-primary)]");
  });

  it("tone=muted 使用弱化色", () => {
    const { container } = render(<Spinner tone="muted" />);
    expect(container.firstElementChild).toHaveClass("text-[var(--star-fg-3)]");
  });

  it("空 label 视为装饰", () => {
    const { container } = render(<Spinner label="" />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });

  it("showLabel 显示可见标签", () => {
    render(<Spinner label="同步中" showLabel />);
    expect(screen.getByText("同步中")).toBeVisible();
  });

  it("透传 className", () => {
    const { container } = render(<Spinner className="custom-spinner" />);
    expect(container.firstElementChild).toHaveClass("custom-spinner");
  });

  it("默认播放旋转，并把开关写到 data-animated 上", () => {
    const { container } = render(<Spinner />);
    const icon = container.querySelector("[data-star-spinner-icon]");
    expect(icon).toHaveAttribute("data-star-motion");
    expect(icon).toHaveAttribute("data-animated", "true");
    // 旋转规则由 CSS 的 [data-star-spinner-icon] 承担，不再用 Tailwind 的 animate-spin
    expect(icon).not.toHaveClass("animate-spin");
  });

  it("animated=false 时标记为不旋转", () => {
    const { container } = render(<Spinner animated={false} />);
    expect(container.querySelector("[data-star-spinner-icon]")).toHaveAttribute(
      "data-animated",
      "false",
    );
  });

  it("showLabel 时只有图标层带旋转钩子，容器不转", () => {
    const { container } = render(<Spinner label="同步中" showLabel />);
    const root = container.firstElementChild;
    const icon = container.querySelector("[data-star-spinner-icon]");
    // 根容器是包着图标和文字的 span，转起来会带着文字打圈
    expect(root).toHaveAttribute("data-star-spinner");
    expect(root).not.toHaveAttribute("data-star-spinner-icon");
    expect(icon?.tagName.toLowerCase()).toBe("svg");
  });
});

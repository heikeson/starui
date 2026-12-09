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
});

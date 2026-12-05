import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { NotificationBadge } from "./notification-badge";

describe("NotificationBadge", () => {
  it("显示未读数与自动生成的读屏文案", () => {
    render(<NotificationBadge count={5} />);

    expect(screen.getByText("5")).toBeVisible();
    expect(screen.getByRole("img", { name: "5 条未读" })).toBeInTheDocument();
  });

  it("超过上限显示 max+", () => {
    render(<NotificationBadge count={120} max={99} />);

    expect(screen.getByText("99+")).toBeVisible();
  });

  it("count 为 0 时退化为圆点", () => {
    const { container } = render(<NotificationBadge count={0} />);
    const root = container.querySelector("[data-star-notification-badge]");

    expect(root).toHaveAttribute("data-dot", "true");
    expect(screen.getByRole("img", { name: "有新通知" })).toBeInTheDocument();
  });

  it("showZero 时 0 也显示数字", () => {
    const { container } = render(<NotificationBadge count={0} showZero />);

    expect(container.querySelector("[data-star-notification-badge]")).toHaveAttribute(
      "data-dot",
      "false",
    );
    expect(screen.getByText("0")).toBeVisible();
  });

  it("position 时变成绝对定位附件，ring 打开外描边", () => {
    const { container } = render(<NotificationBadge count={3} position="top-left" ring />);
    const root = container.querySelector("[data-star-notification-badge]");

    expect(root).toHaveClass("absolute");
    expect(root).toHaveClass("-translate-x-1/2");
    expect(root).toHaveClass("ring-2");
  });
});

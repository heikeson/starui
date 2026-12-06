import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Progress } from "./progress";

describe("Progress 进阶档位", () => {
  it("circle 形态写入 data-variant 与尺寸", () => {
    const { container } = render(<Progress variant="circle" value={40} size="lg" showInfo />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("data-variant", "circle");
    expect(bar).toHaveAttribute("data-size", "lg");
    expect(bar).toHaveAttribute("aria-valuenow", "40");
    expect(container.querySelector("svg")).not.toBeNull();
  });

  it("tone 与 wave 写入标记", () => {
    render(<Progress value={60} tone="warning" wave showInfo />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("data-tone", "warning");
    expect(bar).toHaveAttribute("data-wave", "true");
    expect(screen.getByText("60%")).toBeVisible();
  });

  it("infoFormat 覆盖读数", () => {
    render(<Progress value={3} max={8} showInfo infoFormat={(value, max) => `${value} / ${max}`} />);
    expect(screen.getByText("3 / 8")).toBeVisible();
  });

  it("duration 写入 CSS 变量", () => {
    const { container } = render(<Progress value={20} duration={800} />);
    expect((container.firstElementChild as HTMLElement).style.getPropertyValue("--star-progress-duration")).toBe("800ms");
  });
});

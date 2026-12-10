import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Progress } from "./progress";

/** 从 clip-path: inset(0 X% 0 0) 里取出剩余可见宽度 */
function visiblePercent(bar: HTMLElement | null): number {
  const clip = bar?.style.clipPath ?? "";
  const match = clip.match(/inset\(0(?:px)?\s+([\d.]+)%/);
  if (!match) return Number.NaN;
  return Number.parseFloat(match[1]);
}

describe("Progress", () => {
  it("暴露 aria-valuenow 并用 clip-path 裁出对应比例", () => {
    const { container } = render(<Progress value={30} label="上传" />);
    const root = screen.getByRole("progressbar", { name: "上传" });

    expect(root).toHaveAttribute("aria-valuenow", "30");
    // 30% 可见 → 右侧裁掉 70%
    const bar = container.querySelector<HTMLDivElement>("[data-star-motion]");
    expect(visiblePercent(bar)).toBeCloseTo(70, 1);
  });

  it("改用 clip-path 后不再写 width，避免每帧触发布局", () => {
    const { container } = render(<Progress value={80} />);
    const bar = container.querySelector<HTMLDivElement>("[data-star-motion]");
    expect(bar?.style.width).toBe("");
    expect(bar?.style.clipPath).toContain("inset(");
  });

  it("超出范围时截断到 0 ~ 100", () => {
    const { container } = render(<Progress value={120} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    // 100% 可见 → 不再裁切
    const bar = container.querySelector<HTMLDivElement>("[data-star-motion]");
    expect(visiblePercent(bar)).toBeCloseTo(0, 1);

    const { container: low } = render(<Progress value={-20} />);
    const lowBar = low.querySelector<HTMLDivElement>("[data-star-motion]");
    // 0% 可见 → 全部裁掉
    expect(visiblePercent(lowBar)).toBeCloseTo(100, 1);
  });

  it("圆环形态用 stroke-dashoffset，不受裁切影响", () => {
    const { container } = render(<Progress variant="circle" value={40} />);
    const arc = container.querySelector<SVGCircleElement>("[data-star-motion]");
    expect(arc?.style.strokeDashoffset).not.toBe("");
  });
});

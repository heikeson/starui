import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Progress } from "./progress";

describe("Progress", () => {
  it("暴露 aria-valuenow 并换算宽度", () => {
    const { container } = render(<Progress value={30} label="上传" />);
    const root = screen.getByRole("progressbar", { name: "上传" });

    expect(root).toHaveAttribute("aria-valuenow", "30");
    const bar = container.querySelector<HTMLDivElement>("[data-star-motion]");
    expect(bar?.style.width).toBe("30%");
  });

  it("超出范围时截断到 0 ~ 100", () => {
    const { container } = render(<Progress value={120} />);
    const bar = container.querySelector<HTMLDivElement>("[data-star-motion]");

    expect(bar?.style.width).toBe("100%");
  });
});

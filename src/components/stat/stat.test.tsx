import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Stat } from "./stat";

describe("Stat", () => {
  it("渲染标签、数值、前后缀与说明", () => {
    render(
      <Stat
        label="本月收入"
        value="128,400"
        prefix="¥"
        suffix="RMB"
        description="已扣除退款"
      />,
    );

    const group = screen.getByRole("group", { name: "本月收入" });
    expect(group).toContainElement(screen.getByText("128,400"));
    expect(group).toContainElement(screen.getByText("¥"));
    expect(group).toContainElement(screen.getByText("RMB"));
    expect(screen.getByText("已扣除退款")).toBeVisible();
  });

  it("趋势自动映射颜色，也可显式覆盖", () => {
    const { rerender } = render(<Stat label="访问量" value="2.4k" trend="up" delta="+18%" />);
    const delta = screen.getByText("+18%");
    expect(delta.parentElement).toHaveClass("text-[var(--star-success)]");

    rerender(
      <Stat label="成本" value="¥82" trend="up" trendTone="danger" delta="+8%" />,
    );
    expect(screen.getByText("+8%").parentElement).toHaveClass("text-[var(--star-danger)]");
  });

  it("loading 换成骨架并标记 aria-busy", () => {
    render(<Stat label="加载中" value="42" loading bordered />);
    const group = screen.getByRole("group", { name: "加载中" });
    expect(group).toHaveAttribute("aria-busy", "true");
    expect(group).toHaveAttribute("data-loading", "true");
    expect(screen.queryByText("42")).toBeNull();
    expect(group.querySelector("[data-star-skeleton]")).toBeInTheDocument();
  });
});

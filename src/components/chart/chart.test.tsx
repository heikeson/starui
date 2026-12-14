import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { AreaChart, BarChart, LineChart, PieChart, RadarChart } from "./chart";

const DATA = [
  { month: "一月", revenue: 18, cost: 9 },
  { month: "二月", revenue: 24, cost: 12 },
  { month: "三月", revenue: 21, cost: 11 },
];

const SERIES = [
  { key: "revenue", label: "收入" },
  { key: "cost", label: "成本" },
];

describe("Chart", () => {
  it.each([
    ["line", LineChart],
    ["area", AreaChart],
    ["bar", BarChart],
    ["radar", RadarChart],
  ] as const)("%s 图表渲染标题、图例与正确形态", (variant, Component) => {
    const { container } = render(
      <Component
        data={DATA}
        series={SERIES}
        xKey="month"
        title="收入趋势"
        description="最近三个月"
      />,
    );

    expect(screen.getByRole("img", { name: "收入趋势" })).toBeInTheDocument();
    expect(screen.getByText("收入")).toBeInTheDocument();
    expect(screen.getByText("成本")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveAttribute("data-variant", variant);
  });

  it("饼图图例按数据行展示分类", () => {
    render(
      <PieChart
        data={[
          { channel: "直营", share: 42 },
          { channel: "渠道", share: 31 },
          { channel: "订阅", share: 27 },
        ]}
        series={[{ key: "share", label: "占比" }]}
        xKey="channel"
        title="渠道占比"
        donut
      />,
    );

    expect(screen.getByText("直营")).toBeInTheDocument();
    expect(screen.getByText("渠道")).toBeInTheDocument();
    expect(screen.getByText("订阅")).toBeInTheDocument();
  });

  it("空数据与加载态使用独立占位", () => {
    const { rerender } = render(
      <LineChart data={[]} series={SERIES} empty="本周暂无流量" />,
    );
    expect(screen.getByText("本周暂无流量")).toBeInTheDocument();

    rerender(<LineChart data={DATA} series={SERIES} loading />);
    expect(screen.getByLabelText("图表加载中")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "图表" })).toHaveAttribute("aria-busy", "true");
  });

  it("可关闭图例并使用自定义无障碍名称", () => {
    render(
      <LineChart
        data={DATA}
        series={SERIES}
        xKey="month"
        legend={false}
        ariaLabel="流量走势"
      />,
    );

    expect(screen.getByRole("img", { name: "流量走势" })).toBeInTheDocument();
    expect(screen.queryByText("收入")).not.toBeInTheDocument();
    expect(screen.queryByText("成本")).not.toBeInTheDocument();
  });
});

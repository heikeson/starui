import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "./badge";

describe("Badge", () => {
  it("渲染文本与变体", () => {
    render(<Badge variant="success">完成</Badge>);
    expect(screen.getByText("完成")).toBeVisible();
    expect(screen.getByText("完成")).toHaveAttribute("data-dot", "false");
  });

  it("count 替代 children", () => {
    render(<Badge count={12}>旧文本</Badge>);
    expect(screen.getByText("12")).toBeVisible();
    expect(screen.getByText("12")).toHaveAttribute("data-star-badge-counter");
    expect(screen.queryByText("旧文本")).toBeNull();
  });

  it("超过 max 显示 max+", () => {
    render(<Badge count={120} max={99} />);
    expect(screen.getByText("99+")).toBeVisible();
  });

  it("dot 渲染为圆点", () => {
    render(<Badge dot />);
    expect(screen.getByText("有更新")).toBeInTheDocument();
  });

  it("count=0 退化为圆点", () => {
    render(<Badge count={0} />);
    expect(screen.getByText("有更新")).toBeInTheDocument();
  });

  it("position 输出绝对定位", () => {
    render(<Badge position="top-left">新</Badge>);
    expect(screen.getByText("新")).toHaveClass("absolute");
  });

  it("outline 变体保留描边", () => {
    render(<Badge variant="outline">草稿</Badge>);
    expect(screen.getByText("草稿")).toHaveClass("border-[var(--star-border-strong)]");
  });

  it("透传 className", () => {
    render(<Badge className="custom-badge">x</Badge>);
    expect(screen.getByText("x")).toHaveClass("custom-badge");
  });

  it("animated=false 关闭入场动画", () => {
    render(<Badge animated={false}>静态</Badge>);

    expect(screen.getByText("静态")).toHaveAttribute("data-animated", "false");
  });

  it("size 传数字时按 px 自定义高度", () => {
    render(<Badge size={24}>新</Badge>);

    const badge = screen.getByText("新");
    expect(badge).toHaveAttribute("data-size", "custom");
    expect(badge).toHaveStyle({ height: "24px", minWidth: "24px" });
  });
});

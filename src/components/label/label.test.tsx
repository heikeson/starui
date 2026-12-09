import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Label } from "./label";

describe("Label", () => {
  it("关联 htmlFor", () => {
    render(<Label htmlFor="email">邮箱</Label>);
    expect(screen.getByText("邮箱")).toHaveAttribute("for", "email");
  });

  it("size 默认 md", () => {
    render(<Label>标签</Label>);
    expect(screen.getByText("标签")).toHaveAttribute("data-size", "md");
  });

  it("size=sm 使用小字号", () => {
    render(<Label size="sm">标签</Label>);
    // 11px 走 --star-text-xs，Tailwind 映射成 text-star-xs
    expect(screen.getByText("标签")).toHaveClass("text-star-xs");
  });

  it("optional 显示可选", () => {
    render(<Label optional>昵称</Label>);
    expect(screen.getByText("可选")).toBeVisible();
  });

  it("tone=danger 使用危险色", () => {
    render(<Label tone="danger">必填</Label>);
    expect(screen.getByText("必填")).toHaveClass("text-[var(--star-danger)]");
  });

  it("tone=muted 使用弱化色", () => {
    render(<Label tone="muted">说明</Label>);
    expect(screen.getByText("说明")).toHaveClass("text-[var(--star-fg-3)]");
  });

  it("透传原生属性", () => {
    render(<Label data-testid="label" title="提示">x</Label>);
    expect(screen.getByTestId("label")).toHaveAttribute("title", "提示");
  });
});

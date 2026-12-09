import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tag } from "./tag";

describe("Tag", () => {
  it("三档尺寸对应 24 / 32 / 40", () => {
    const { rerender } = render(<Tag size="small">小</Tag>);
    expect(screen.getByText("小").parentElement).toHaveClass("h-6");

    rerender(<Tag size="medium">中</Tag>);
    expect(screen.getByText("中").parentElement).toHaveClass("h-8");

    rerender(<Tag size="large">大</Tag>);
    expect(screen.getByText("大").parentElement).toHaveClass("h-10");
  });

  it("size 传数字时只改这一枚的高度", () => {
    render(<Tag size={30}>自定义</Tag>);
    expect(screen.getByText("自定义").parentElement).toHaveStyle({ height: "30px" });
  });

  it("颜色写进 CSS 变量：命名色取主题令牌，浅底与文字由基色推导", () => {
    const { container, rerender } = render(<Tag color="success">命名色</Tag>);
    const root = () => container.querySelector<HTMLElement>("[data-star-motion]");
    expect(root()?.style.getPropertyValue("--tag-color")).toBe("var(--star-success)");
    expect(root()?.style.getPropertyValue("--tag-bg")).toBe(
      "color-mix(in oklab, var(--star-success) 14%, var(--star-surface))",
    );
    expect(root()?.style.getPropertyValue("--tag-fg")).toBe(
      "color-mix(in oklab, var(--star-success) 72%, var(--star-fg))",
    );

    rerender(<Tag color="#7c3aed">自定义</Tag>);
    expect(root()?.style.getPropertyValue("--tag-color")).toBe("#7c3aed");
    expect(root()?.style.getPropertyValue("--tag-border")).toBe("#7c3aed");
  });

  it("可关闭时点 × 触发回调且不冒泡到整枚点击", async () => {
    const onClose = vi.fn();
    const onClick = vi.fn();
    render(
      <Tag closable onClose={onClose} onClick={onClick}>
        草稿
      </Tag>,
    );

    await userEvent.click(screen.getByRole("button", { name: "关闭" }));

    expect(onClose).toHaveBeenCalledOnce();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("有 onClick 时升为按钮语义，Enter / 空格可触发", async () => {
    const onClick = vi.fn();
    render(<Tag onClick={onClick}>可点</Tag>);

    const tag = screen.getByRole("button", { name: "可点" });
    tag.focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");

    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("禁用时不可交互，也不渲染按钮语义", () => {
    const onClick = vi.fn();
    render(
      <Tag disabled onClick={onClick} closable>
        禁用
      </Tag>,
    );

    expect(screen.queryByRole("button", { name: "禁用" })).toBeNull();
    expect(screen.getByRole("button", { name: "关闭" })).toBeDisabled();
  });
});

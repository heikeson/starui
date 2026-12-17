import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "./input";

describe("Input", () => {
  it("无前后缀时只渲染一个 input", () => {
    const { container } = render(<Input placeholder="搜索" />);

    expect(container.querySelectorAll("input")).toHaveLength(1);
    expect(container.firstChild).toBe(container.querySelector("input"));
  });

  it("有前缀时套容器并保留 input 语义", () => {
    const { container } = render(<Input prefix={<span>¥</span>} placeholder="金额" />);

    expect(screen.getByText("¥")).toBeVisible();
    expect(screen.getByPlaceholderText("金额")).toBeInTheDocument();
    expect(container.querySelector("input")).not.toBe(container.firstChild);
  });

  it("clearable 在有值时出现清除按钮并回调", async () => {
    const onClear = vi.fn();
    render(<Input clearable value="abc" onClear={onClear} onChange={() => {}} />);

    await userEvent.click(screen.getByRole("button", { name: "清除" }));

    expect(onClear).toHaveBeenCalledOnce();
  });

  it("尺寸切到 sm 时高度变 32", () => {
    render(<Input size="sm" placeholder="小号" />);

    expect(screen.getByPlaceholderText("小号")).toHaveClass(
      "h-[var(--star-control-h-sm)]",
    );
  });

  it("size 传数字时按 px 写行内高度", () => {
    render(<Input size={36} placeholder="自定义" />);

    expect(screen.getByPlaceholderText("自定义")).toHaveStyle({ height: "36px" });
  });

  it("宽度固定且高度 auto 时写行内宽高", () => {
    render(<Input width={200} height="auto" placeholder="宽高自定义" />);
    const input = screen.getByPlaceholderText("宽高自定义");
    expect(input).toHaveStyle({ width: "200px", height: "auto" });
    expect(input).toHaveClass("h-auto");
  });

  it("radius 槽位映射令牌或透传任意长度", () => {
    render(
      <>
        <Input radius="full" placeholder="胶囊" />
        <Input radius="10px" placeholder="定值" />
      </>,
    );

    expect(screen.getByPlaceholderText("胶囊")).toHaveStyle({
      borderRadius: "var(--star-radius-full)",
    });
    expect(screen.getByPlaceholderText("定值")).toHaveStyle({ borderRadius: "10px" });
  });

  it("带前后缀时 className 与 style 落在控件根节点", () => {
    const { container } = render(
      <Input
        prefix={<span>¥</span>}
        className="w-64 custom-input"
        style={{ marginTop: 8 }}
        placeholder="金额"
      />,
    );
    const root = container.querySelector("[data-star-input]") as HTMLElement;
    const input = screen.getByPlaceholderText("金额");

    expect(root).toHaveClass("w-64", "custom-input");
    expect(root).not.toHaveClass("w-full");
    expect(root).toHaveStyle({ marginTop: "8px" });
    expect(input).not.toHaveClass("w-64");
    expect(input.style.marginTop).toBe("");
  });

  it("showCount 时 className 仍落在 data-star-input 根节点", () => {
    const { container } = render(
      <Input showCount maxLength={10} className="w-52" placeholder="计数" />,
    );
    const root = container.querySelector("[data-star-input]") as HTMLElement;

    expect(root).toHaveClass("w-52");
    expect(root).not.toHaveClass("w-full");
    expect(screen.getByText("0 / 10")).toBeVisible();
  });

  it("带附加区时 width 作用于整体，不挤压内层输入框", () => {
    const { container } = render(<Input addonBefore="https://" width={300} placeholder="域名" />);
    const wrapper = container.firstElementChild as HTMLElement;
    const control = container.querySelector("[data-star-input]") as HTMLElement;

    expect(wrapper).toHaveStyle({ width: "300px" });
    expect(wrapper).toHaveClass("min-w-0");
    expect(control.style.width).toBe("");
    expect(screen.getByPlaceholderText("域名")).toBeVisible();
  });
});

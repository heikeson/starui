import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ICON_NAMES, Icon } from "./icon";

describe("Icon", () => {
  it("publishes 32 built-in names and renders them as SVG", () => {
    const { container } = render(
      <>
        {ICON_NAMES.map((name) => (
          <Icon key={name} name={name} />
        ))}
      </>,
    );
    expect(ICON_NAMES).toHaveLength(32);
    expect(container.querySelectorAll("svg")).toHaveLength(32);
  });

  it("尺寸、线宽与语气落到 svg 与类名", () => {
    const { container } = render(
      <Icon size={24} strokeWidth={2} tone="danger">
        <path d="M4 12h16" />
      </Icon>,
    );
    const svg = container.querySelector("svg") as SVGSVGElement;
    expect(svg).toHaveAttribute("width", "24");
    expect(svg).toHaveAttribute("height", "24");
    expect(svg).toHaveAttribute("stroke-width", "2");
    expect(container.firstElementChild).toHaveClass("text-[var(--star-danger)]");
  });

  it("按名称绘制内置 SVG 图标并可提供无障碍名称", () => {
    const { container } = render(<Icon name="sparkles" label="星光" />);
    expect(screen.getByRole("img", { name: "星光" })).toBeVisible();
    expect(container.querySelectorAll("svg path")).toHaveLength(3);
  });

  it("自定义 SVG 内容优先于内置名称", () => {
    const { container } = render(
      <Icon name="star">
        <path data-testid="custom-icon" d="M3 12h18" />
      </Icon>,
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
    expect(container.querySelectorAll("svg path")).toHaveLength(1);
  });

  it("label 提供可访问名称，否则装饰隐藏", () => {
    const { rerender } = render(<Icon label="关闭"><path d="M6 6l12 12" /></Icon>);
    expect(screen.getByRole("img", { name: "关闭" })).toBeVisible();
    rerender(<Icon><path d="M6 6l12 12" /></Icon>);
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("spin 添加旋转类", () => {
    const { container } = render(<Icon spin><path d="M12 3v18" /></Icon>);
    expect(container.firstElementChild).toHaveClass("animate-spin");
  });
});

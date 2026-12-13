import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card } from "./card";
import { Icon } from "../icon";
import { pixelStylePack } from "../theme-provider/style-packs/pixel";
import { techStylePack } from "../theme-provider/style-packs/tech";
import { StylePackProvider } from "../theme-provider/style-pack-provider";
import { ThemeProvider } from "../theme-provider/theme-provider";

describe("Card", () => {
  it("overflow=visible 时不裁切内容", () => {
    const { container } = render(<Card overflow="visible">内容</Card>);
    expect((container.firstElementChild as HTMLElement | null)?.className).toContain("overflow-visible");
  });

  it("渲染内容与尺寸", () => {
    const { container } = render(<Card size="lg">内容</Card>);
    const card = container.firstElementChild as HTMLElement;
    expect(card).toHaveAttribute("data-size", "lg");
    expect(card.style.getPropertyValue("--star-card-pad")).toBe("1.75rem");
  });

  it("渲染 header / extra / footer 槽位", () => {
    render(
      <Card header={<span>标题</span>} extra={<button type="button">更多</button>} footer={<span>底部</span>}>
        <p>正文</p>
      </Card>,
    );
    expect(screen.getByText("标题")).toBeVisible();
    expect(screen.getByRole("button", { name: "更多" })).toBeVisible();
    expect(screen.getByText("底部")).toBeVisible();
    expect(screen.getByText("正文")).toBeVisible();
  });

  it("loading 显示转圈并降透明", () => {
    const { container } = render(<Card loading>内容</Card>);
    expect(container.firstElementChild).toHaveAttribute("data-loading", "true");
    expect(screen.getByRole("status", { name: "加载中" })).toBeInTheDocument();
  });

  it("tone 输出语义标记", () => {
    const { container } = render(<Card tone="danger">危险</Card>);
    expect(container.firstElementChild).toHaveAttribute("data-tone", "danger");
  });

  it("radius 预设映射到令牌，自定义值原样生效", () => {
    const { container, rerender } = render(<Card radius="full">圆角</Card>);
    expect((container.firstElementChild as HTMLElement).style.borderRadius).toBe(
      "var(--star-radius-full)",
    );

    rerender(<Card radius="22px">圆角</Card>);
    expect((container.firstElementChild as HTMLElement).style.borderRadius).toBe("22px");
  });

  it("surface 写入卡片自身，default 保持继承", () => {
    const { container, rerender } = render(<Card surface="sketch">手绘</Card>);
    expect(container.firstElementChild).toHaveAttribute("data-star-surface", "sketch");

    rerender(<Card surface="default">继承</Card>);
    expect(container.firstElementChild).not.toHaveAttribute("data-star-surface");
  });

  it("surface 同时覆盖卡片内图标包，嵌套材质优先于外层", () => {
    const { container } = render(
      <StylePackProvider packs={[techStylePack, pixelStylePack]}>
        <ThemeProvider surface="tech">
          <Card surface="pixel">
            <Icon name="sparkles" />
          </Card>
        </ThemeProvider>
      </StylePackProvider>,
    );

    const icon = container.querySelector("[data-star-icon]");
    expect(icon).toHaveAttribute("data-star-icon-pack", "pixel");
    expect(icon).toHaveAttribute("data-star-icon-style", "pixel");
    expect(icon).toHaveAttribute("data-star-icon-source", "surface");
  });

  it("variant=outline 使用透明底", () => {
    const { container } = render(<Card variant="outline">x</Card>);
    expect(container.firstElementChild).toHaveClass("bg-transparent");
  });

  it("variant=ghost 使用浅底", () => {
    const { container } = render(<Card variant="ghost">x</Card>);
    expect(container.firstElementChild).toHaveClass("bg-[var(--star-surface-2)]");
  });

  it("variant=muted 与 ghost 同底，dashed 用虚线与透明底", () => {
    const { container, rerender } = render(<Card variant="muted">x</Card>);
    expect(container.firstElementChild).toHaveClass("bg-[var(--star-surface-2)]");

    rerender(<Card variant="dashed">x</Card>);
    expect(container.firstElementChild).toHaveClass("border-dashed");
    expect(container.firstElementChild).toHaveClass("bg-transparent");
  });

  it("flush 把内边距变量清零，子元素可自行控制", () => {
    const { container } = render(<Card flush>x</Card>);
    expect(
      (container.firstElementChild as HTMLElement).style.getPropertyValue("--star-card-pad"),
    ).toBe("0px");
  });

  it("extra 单独存在时靠右", () => {
    render(<Card extra={<span>操作</span>}>正文</Card>);
    expect(screen.getByText("操作").parentElement).toHaveClass("justify-end");
  });

  it("透传 className", () => {
    const { container } = render(<Card className="custom-card">x</Card>);
    expect(container.firstElementChild).toHaveClass("custom-card");
  });
});

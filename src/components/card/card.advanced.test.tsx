import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card, CardContent, CardHeader } from "./card";

describe("Card 进阶档位", () => {
  it("size / tone 写入 data 标记", () => {
    const { container } = render(
      <Card size="lg" tone="success">
        内容
      </Card>,
    );
    const card = container.firstElementChild as HTMLElement;
    expect(card).toHaveAttribute("data-size", "lg");
    expect(card).toHaveAttribute("data-tone", "success");
  });

  it("header / extra / footer 槽位可替换", () => {
    render(
      <Card
        header={<span>头部</span>}
        extra={<span>附加</span>}
        footer={<button type="button">底部操作</button>}
      >
        <p>正文</p>
      </Card>,
    );
    expect(screen.getByText("头部")).toBeVisible();
    expect(screen.getByText("附加")).toBeVisible();
    expect(screen.getByRole("button", { name: "底部操作" })).toBeVisible();
  });

  it("loading 降低内容透明度并叠转圈", () => {
    const { container } = render(<Card loading>内容</Card>);
    expect(container.firstElementChild).toHaveAttribute("data-loading", "true");
    expect(screen.getByRole("status", { name: "加载中" })).toBeVisible();
  });

  it("size 映射到 --star-card-pad", () => {
    const { container } = render(<Card size="sm">内容</Card>);
    expect((container.firstElementChild as HTMLElement).style.getPropertyValue("--star-card-pad")).toBe("0.875rem");
  });

  it("单独使用 CardContent 时保留顶部内边距", () => {
    const { container } = render(
      <Card>
        <CardContent>正文</CardContent>
      </Card>,
    );
    const card = container.firstElementChild as HTMLElement;
    expect(card.style.getPropertyValue("--star-card-pad")).toBe("1.25rem");
    expect(card.style.getPropertyValue("--star-card-content-pt")).toBe("");
    expect(screen.getByText("正文")).toHaveAttribute("data-star-card-content");
  });

  it("有 CardHeader 时 CardContent 不再重复顶部间距", () => {
    render(
      <Card>
        <CardHeader>标题</CardHeader>
        <CardContent>正文</CardContent>
      </Card>,
    );
    expect(screen.getByText("标题")).toHaveAttribute("data-star-card-header");
    expect(screen.getByText("正文")).toHaveAttribute("data-star-card-content");
    expect(screen.getByText("正文")).toHaveClass("[&:not(:first-child)]:pt-0");
  });

  it("header 属性存在时 CardContent 的顶部间距归零", () => {
    const { container } = render(
      <Card header={<span>标题</span>}>
        <CardContent>正文</CardContent>
      </Card>,
    );
    const card = container.firstElementChild as HTMLElement;
    expect(card.style.getPropertyValue("--star-card-content-pt")).toBe("0px");
  });
});

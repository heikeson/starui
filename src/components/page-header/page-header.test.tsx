import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PageHeader } from "./page-header";

describe("PageHeader", () => {
  it("渲染标题、说明、路径与操作区", () => {
    render(
      <PageHeader
        breadcrumbs={<span>项目 / 成员</span>}
        eyebrow="Workspace"
        title="成员管理"
        description="统一管理访问权限。"
        actions={<button type="button">邀请成员</button>}
        meta={<span>共 12 人</span>}
      />,
    );

    expect(screen.getByRole("heading", { level: 1, name: "成员管理" })).toBeVisible();
    expect(screen.getByText("统一管理访问权限。")).toBeVisible();
    expect(screen.getByRole("button", { name: "邀请成员" })).toBeVisible();
    expect(screen.getByText("共 12 人")).toBeVisible();
  });

  it("支持标题层级、尺寸与吸顶标记", () => {
    const { container, rerender } = render(
      <PageHeader title="次级页头" headingLevel={2} size="sm" sticky bordered />,
    );

    expect(screen.getByRole("heading", { level: 2, name: "次级页头" })).toBeVisible();
    const header = container.firstElementChild as HTMLElement;
    expect(header).toHaveAttribute("data-size", "sm");
    expect(header).toHaveClass("sticky");
    expect(header).toHaveClass("border-b");

    rerender(<PageHeader title={<><span>富文本</span>标题</>} align="center" />);
    expect(container.firstElementChild).toHaveAttribute("data-align", "center");
  });

  it("支持三级标题与默认左对齐", () => {
    const { container } = render(<PageHeader title="三级标题" headingLevel={3} />);
    const header = container.firstElementChild as HTMLElement;

    expect(screen.getByRole("heading", { level: 3, name: "三级标题" })).toBeVisible();
    expect(header).toHaveAttribute("data-align", "left");
    expect(header).not.toHaveClass("sticky");
  });
});

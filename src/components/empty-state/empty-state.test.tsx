import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { EmptyState } from "./empty-state";

describe("EmptyState", () => {
  it("渲染标题、说明与操作区", () => {
    render(
      <EmptyState title="还没有部署" description="连上仓库后会自动出现" action={<button>去连接</button>} />,
    );

    expect(screen.getByText("还没有部署")).toBeVisible();
    expect(screen.getByText("连上仓库后会自动出现")).toBeVisible();
    expect(screen.getByRole("button", { name: "去连接" })).toBeVisible();
  });

  it("默认标题为「暂无内容」", () => {
    render(<EmptyState />);

    expect(screen.getByText("暂无内容")).toBeVisible();
  });

  it("card 版式与紧凑尺寸输出对应状态标记", () => {
    const { container } = render(
      <EmptyState variant="card" size="sm" compact animated={false} />,
    );
    const root = container.querySelector("[data-star-empty-state]");

    expect(root).toHaveAttribute("data-variant", "card");
    expect(root).toHaveAttribute("data-size", "sm");
    expect(root).toHaveAttribute("data-animated", "false");
  });
});

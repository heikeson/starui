import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tag } from "./tag";

describe("Tag", () => {
  it("渲染文案与语气", () => {
    const { container } = render(<Tag tone="success">已发布</Tag>);

    expect(screen.getByText("已发布")).toBeVisible();
    expect(container.querySelector("span")).toHaveClass("text-[var(--star-success)]");
  });

  it("可关闭时点 × 触发回调", async () => {
    const onClose = vi.fn();
    render(
      <Tag closable onClose={onClose}>
        草稿
      </Tag>,
    );

    await userEvent.click(screen.getByRole("button", { name: "移除" }));

    expect(onClose).toHaveBeenCalledOnce();
  });
});

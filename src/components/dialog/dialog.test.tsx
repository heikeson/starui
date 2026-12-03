import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Dialog } from "./dialog";

describe("Dialog", () => {
  it("open 为 true 时以模态方式展开", () => {
    render(
      <Dialog open title="确认删除">
        <p>正文</p>
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("open");
    expect(screen.getByText("确认删除")).toBeVisible();
  });

  it("open 为 false 时不显示", () => {
    render(<Dialog open={false} title="确认删除" />);

    expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute("open");
  });

  it("关闭时回调 false", () => {
    const onOpenChange = vi.fn();
    render(<Dialog open title="标题" onOpenChange={onOpenChange} />);

    screen.getByRole("dialog").dispatchEvent(new Event("close"));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

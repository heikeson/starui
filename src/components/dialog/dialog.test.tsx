import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
    expect(dialog).toHaveAttribute("data-state", "open");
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

  it("退场动画结束后才真正关闭原生 dialog", async () => {
    function Demo() {
      const [open, setOpen] = useState(true);
      return (
        <Dialog open={open} onOpenChange={setOpen} title="标题">
          <button type="button" onClick={() => setOpen(false)}>
            关闭弹层
          </button>
        </Dialog>
      );
    }

    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "关闭弹层" }));

    // 关闭后先进入退场态，原生 dialog 仍然打开
    expect(screen.getByRole("dialog")).toHaveAttribute("data-state", "closed");
    expect(screen.getByRole("dialog")).toHaveAttribute("open");

    await waitFor(() =>
      expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute("open"),
    );
  });

  it("内置关闭按钮把状态回写为 false", async () => {
    const onOpenChange = vi.fn();
    const { container } = render(<Dialog open title="标题" onOpenChange={onOpenChange} />);
    const close = container.querySelector("[data-star-dialog-close]");

    expect(close).not.toBeNull();
    await userEvent.click(close as Element);

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("标题与描述通过 aria 关联，footer 固定渲染", () => {
    render(
      <Dialog
        open
        title="标题"
        description="说明"
        footer={<button type="button">确认</button>}
      >
        <p>正文</p>
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog");
    const title = screen.getByRole("heading", { name: "标题" });

    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.getByRole("button", { name: "确认" })).toBeVisible();
  });

  it("showClose 为 false 时不渲染关闭按钮", () => {
    render(<Dialog open title="标题" showClose={false} />);

    expect(screen.queryByRole("button", { name: "关闭" })).toBeNull();
  });

  it("默认带景深与窄屏拖拽手柄，均可关闭", () => {
    const { container, rerender } = render(<Dialog open title="标题" />);

    expect(container.querySelector("[data-star-dialog]")).toHaveAttribute("data-depth", "true");
    expect(container.querySelector("[data-star-dialog-grabber]")).not.toBeNull();

    rerender(<Dialog open title="标题" depth={false} dragToClose={false} />);

    expect(container.querySelector("[data-star-dialog]")).toHaveAttribute("data-depth", "false");
    expect(container.querySelector("[data-star-dialog-grabber]")).toBeNull();
  });

  it("animated 为 false 时立即关闭", async () => {
    function Demo() {
      const [open, setOpen] = useState(true);
      return (
        <Dialog open={open} onOpenChange={setOpen} title="标题" animated={false}>
          <button type="button" onClick={() => setOpen(false)}>
            关闭弹层
          </button>
        </Dialog>
      );
    }

    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "关闭弹层" }));

    await waitFor(() =>
      expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute("open"),
    );
  });
});

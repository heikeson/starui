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
            关闭
          </button>
        </Dialog>
      );
    }

    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "关闭" }));

    // 关闭后先进入退场态，原生 dialog 仍然打开
    expect(screen.getByRole("dialog")).toHaveAttribute("data-state", "closed");
    expect(screen.getByRole("dialog")).toHaveAttribute("open");

    await waitFor(() =>
      expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute("open"),
    );
  });

  it("animated 为 false 时立即关闭", async () => {
    function Demo() {
      const [open, setOpen] = useState(true);
      return (
        <Dialog open={open} onOpenChange={setOpen} title="标题" animated={false}>
          <button type="button" onClick={() => setOpen(false)}>
            关闭
          </button>
        </Dialog>
      );
    }

    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "关闭" }));

    await waitFor(() =>
      expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute("open"),
    );
  });
});

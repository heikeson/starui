import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Drawer } from "./drawer";

describe("Drawer", () => {
  it("overlay 模式以模态展开，并写出方向与遮罩标记", () => {
    render(
      <Drawer open title="筛选" side="left" mask={false}>
        <p>正文</p>
      </Drawer>,
    );
    const dialog = screen.getByRole("dialog");

    expect(dialog).toHaveAttribute("open");
    expect(dialog).toHaveAttribute("data-side", "left");
    expect(dialog).toHaveAttribute("data-mask", "false");
    expect(screen.getByRole("heading", { name: "筛选" })).toBeVisible();
  });

  it("默认带遮罩标记，标题与描述建立 aria 关联", () => {
    render(
      <Drawer open title="筛选" description="按状态过滤">
        <p>正文</p>
      </Drawer>,
    );
    const dialog = screen.getByRole("dialog");
    const title = screen.getByRole("heading", { name: "筛选" });

    expect(dialog).toHaveAttribute("data-mask", "true");
    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
  });

  it("Esc 关闭时回写 false，退场播完才真正关闭", async () => {
    function Demo() {
      const [open, setOpen] = useState(true);
      return (
        <Drawer open={open} onOpenChange={setOpen} title="筛选">
          <p>正文</p>
        </Drawer>
      );
    }

    render(<Demo />);
    await userEvent.keyboard("{Escape}");

    expect(screen.getByRole("dialog")).toHaveAttribute("data-state", "closed");
    await waitFor(() =>
      expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute("open"),
    );
  });

  it("animated 为 false 时立即关闭", async () => {
    function Demo() {
      const [open, setOpen] = useState(true);
      return (
        <Drawer open={open} onOpenChange={setOpen} title="筛选" animated={false}>
          <p>正文</p>
        </Drawer>
      );
    }

    render(<Demo />);
    await userEvent.keyboard("{Escape}");

    await waitFor(() =>
      expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute("open"),
    );
  });

  it("内置关闭按钮回写 false", async () => {
    const onOpenChange = vi.fn();
    const { container } = render(<Drawer open title="筛选" onOpenChange={onOpenChange} />);

    await userEvent.click(container.querySelector("[data-star-drawer-close]") as Element);

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("上下抽屉渲染拖拽手柄，左右抽屉与关闭开关时不渲染", () => {
    const { container, rerender } = render(<Drawer open title="筛选" side="bottom" />);
    expect(container.querySelector("[data-star-drawer-grabber]")).not.toBeNull();

    rerender(<Drawer open title="筛选" side="left" />);
    expect(container.querySelector("[data-star-drawer-grabber]")).toBeNull();

    rerender(<Drawer open title="筛选" side="bottom" dragToClose={false} />);
    expect(container.querySelector("[data-star-drawer-grabber]")).toBeNull();
  });

  it("左右抽屉用内侧拖拽带，上下用手柄；景深可关", () => {
    const { container, rerender } = render(<Drawer open title="筛选" side="right" />);

    expect(container.querySelector("[data-star-drawer-dragband]")).not.toBeNull();
    expect(container.querySelector("[data-star-drawer-grabber]")).toBeNull();
    expect(container.querySelector("[data-star-drawer]")).toHaveAttribute("data-depth", "true");

    rerender(<Drawer open title="筛选" side="bottom" depth={false} />);

    expect(container.querySelector("[data-star-drawer-grabber]")).not.toBeNull();
    expect(container.querySelector("[data-star-drawer-dragband]")).toBeNull();
    expect(container.querySelector("[data-star-drawer]")).toHaveAttribute("data-depth", "false");
  });

  it("push 模式渲染为 region，收起时 inert", () => {
    const { container, rerender } = render(
      <Drawer mode="push" side="right" open={false} title="导航">
        <p>正文</p>
      </Drawer>,
    );
    const root = container.querySelector("[data-star-drawer-push]");

    expect(root).toHaveAttribute("data-side", "right");
    expect(root).toHaveAttribute("data-open", "false");
    expect(root).toHaveAttribute("inert");

    rerender(
      <Drawer mode="push" side="right" open title="导航">
        <p>正文</p>
      </Drawer>,
    );

    const opened = container.querySelector("[data-star-drawer-push]");
    expect(opened).toHaveAttribute("data-open", "true");
    expect(opened).not.toHaveAttribute("inert");
    expect(screen.getByRole("region", { name: "导航" })).toBeInTheDocument();
  });
});

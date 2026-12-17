import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog } from "./dialog";
import { Select } from "../select";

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

  it("窄屏拖拽手柄可关闭", () => {
    const { container, rerender } = render(<Dialog open title="标题" />);

    expect(container.querySelector("[data-star-dialog-grabber]")).not.toBeNull();

    rerender(<Dialog open title="标题" dragToClose={false} />);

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

  it("拖拽跟手，松手后保留 data-dragged，避免入场动画重播", () => {
    const { container } = render(<Dialog open title="标题" dragThreshold={96} />);
    const dialog = screen.getByRole("dialog");
    const grabber = container.querySelector("[data-star-dialog-grabber]") as HTMLElement;
    const panel = container.querySelector("[data-star-dialog-panel]") as HTMLElement;

    // jsdom 没有 PointerEvent 构造器，用 MouseEvent 带上 clientX / clientY 派发同类型事件
    fireEvent(grabber, new MouseEvent("pointerdown", { bubbles: true, clientX: 40, clientY: 10 }));
    expect(dialog).toHaveAttribute("data-dragging", "true");
    expect(dialog).toHaveAttribute("data-dragged", "true");

    // 位移控制在阈值与甩动区间以内，验证回弹而不是关闭
    fireEvent(grabber, new MouseEvent("pointermove", { bubbles: true, clientX: 40, clientY: 30 }));
    expect(panel.style.transform).toBe("translateY(20px)");

    fireEvent(grabber, new MouseEvent("pointerup", { bubbles: true, clientX: 40, clientY: 30 }));
    expect(dialog).toHaveAttribute("data-dragging", "false");
    expect(dialog).toHaveAttribute("data-dragged", "true");
    expect(panel.style.transform).toBe("translateY(0px)");
    expect(panel.style.transition).toContain("var(--star-duration-fast)");
  });

  it("底部 Select 的 portal 面板挂到打开的 dialog 内并可选中", async () => {
    function BottomSelect() {
      const [branch, setBranch] = useState("main");
      return (
        <Dialog open title="部署设置" footer={<button type="button">保存</button>}>
          <div style={{ minHeight: 240 }} />
          <Select
            popup="portal"
            label="部署分支"
            options={[
              { value: "main", label: "主分支" },
              { value: "dev", label: "联调" },
            ]}
            value={branch}
            onValueChange={(next) => setBranch(next as string)}
          />
        </Dialog>
      );
    }

    render(<BottomSelect />);
    const trigger = screen.getByRole("combobox", { name: "部署分支" });
    await userEvent.click(trigger);

    const panel = screen.getByRole("listbox");
    const host = panel.closest("[data-star-portal-scope]") as HTMLElement;
    expect(host.parentElement).toBe(screen.getByRole("dialog"));
    expect(panel.style.position).toBe("fixed");
    expect(panel.className).toContain("z-[var(--star-z-overlay)]");

    await userEvent.click(screen.getByRole("option", { name: "联调" }));
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(trigger).toHaveFocus();
  });

  it("Dialog 内 Select 按 Esc 只收起面板并保持 dialog 打开", async () => {
    render(
      <Dialog open title="部署设置">
        <Select
          popup="portal"
          label="部署分支"
          options={[{ value: "main", label: "主分支" }]}
        />
      </Dialog>,
    );
    const trigger = screen.getByRole("combobox", { name: "部署分支" });
    await userEvent.click(trigger);
    expect(screen.getByRole("listbox")).toBeInTheDocument();

    trigger.focus();
    await userEvent.keyboard("{Escape}");

    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(screen.getByRole("dialog")).toHaveAttribute("open");
    expect(trigger).toHaveFocus();
  });

  it("Dialog 内 Select 点击外部只收起面板，不关闭 dialog", async () => {
    render(
      <Dialog open title="部署设置">
        <Select
          popup="portal"
          label="部署分支"
          options={[{ value: "main", label: "主分支" }]}
        />
      </Dialog>,
    );
    await userEvent.click(screen.getByRole("combobox", { name: "部署分支" }));
    expect(screen.getByRole("listbox")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("heading", { name: "部署设置" }));

    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(screen.getByRole("dialog")).toHaveAttribute("open");
  });

  it("Dialog 内可搜索 Select 按 Esc 收起并归还焦点", async () => {
    render(
      <Dialog open title="部署设置">
        <Select
          popup="portal"
          searchable
          label="部署分支"
          options={[{ value: "main", label: "主分支" }]}
        />
      </Dialog>,
    );
    const trigger = screen.getByRole("combobox", { name: "部署分支" });
    await userEvent.click(trigger);
    const search = await screen.findByRole("textbox", { name: "搜索选项" });
    await waitFor(() => expect(search).toHaveFocus());

    await userEvent.keyboard("{Escape}");

    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(screen.getByRole("dialog")).toHaveAttribute("open");
    await waitFor(() => expect(trigger).toHaveFocus());
  });
});

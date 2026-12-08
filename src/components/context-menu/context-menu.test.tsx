import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContextMenu, type ContextMenuEntry } from "./context-menu";

const ITEMS: ContextMenuEntry[] = [
  {
    id: "rename",
    label: "重命名",
    shortcut: "F2",
  },
  {
    id: "locked",
    label: "锁定",
    disabled: true,
  },
  { id: "sep", type: "separator" },
  {
    id: "delete",
    label: "删除",
    danger: true,
  },
];

describe("ContextMenu", () => {
  it("右键打开 body 下的菜单并回传选择", async () => {
    const onSelect = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <ContextMenu items={ITEMS} onSelect={onSelect} onOpenChange={onOpenChange}>
        <div>项目卡片</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByText("项目卡片"), {
      clientX: 24,
      clientY: 30,
    });

    const menu = await screen.findByRole("menu", { name: "上下文菜单" });
    expect(document.body.contains(menu)).toBe(true);
    expect(onOpenChange).toHaveBeenLastCalledWith(true);

    await userEvent.click(screen.getByRole("menuitem", { name: /重命名/ }));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "rename" }));
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  });

  it("键盘循环跳过禁用项，Esc 关闭并归还焦点", async () => {
    render(
      <ContextMenu items={ITEMS}>
        <div>键盘区域</div>
      </ContextMenu>,
    );

    const trigger = screen.getByText("键盘区域").parentElement as HTMLElement;
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "F10", shiftKey: true });

    const rename = await screen.findByRole("menuitem", { name: /重命名/ });
    await waitFor(() => expect(rename).toHaveFocus());

    fireEvent.keyDown(rename, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "删除" })).toHaveFocus();

    fireEvent.keyDown(document.activeElement as HTMLElement, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("支持点击触发与危险项标记", async () => {
    render(
      <ContextMenu items={ITEMS} trigger="click">
        <button type="button">更多操作</button>
      </ContextMenu>,
    );

    await userEvent.click(screen.getByRole("button", { name: "更多操作" }));
    const remove = await screen.findByRole("menuitem", { name: /删除/ });

    expect(remove).toHaveAttribute("data-danger", "true");
    expect(remove).toHaveClass("text-[var(--star-danger)]");
  });

  it("closeOnEscape=false 时保留菜单，并支持自定义条目渲染", async () => {
    render(
      <ContextMenu
        items={ITEMS}
        closeOnEscape={false}
        renderItem={(item) => <span>自定义-{item.id}</span>}
      >
        <div>保留菜单</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByText("保留菜单"));
    const item = await screen.findByRole("menuitem", { name: "自定义-rename" });
    fireEvent.keyDown(item, { key: "Escape" });

    expect(screen.getByRole("menu")).toBeInTheDocument();
  });
});

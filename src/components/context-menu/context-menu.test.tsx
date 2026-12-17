import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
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
  it("global 模式：shouldOpen 放行才打开，未放行保留原生菜单", async () => {
    render(
      <div>
        <div data-allow="1">可接管区域</div>
        <div data-allow="0">普通区域</div>
        <ContextMenu
          mode="global"
          items={ITEMS}
          shouldOpen={(event) => (event.target as HTMLElement).dataset.allow === "1"}
        />
      </div>,
    );

    // 未命中：不渲染菜单（宿主保留浏览器原生菜单）
    fireEvent(
      screen.getByText("普通区域"),
      new MouseEvent("contextmenu", { bubbles: true, clientX: 10, clientY: 10 }),
    );
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    // 命中：在指针附近打开
    fireEvent(
      screen.getByText("可接管区域"),
      new MouseEvent("contextmenu", { bubbles: true, clientX: 100, clientY: 80 }),
    );
    const menu = await screen.findByRole("menu");
    expect(menu.style.left).toBe("100px");
    expect(menu.style.top).toBe("80px");
    expect(menu.style.transformOrigin).toBe("left top");
  });

  it("靠近视口边缘被夹回时，缩放原点转向指针所在的一侧", async () => {
    const widthSpy = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(300);
    const heightSpy = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(200);
    try {
      render(<ContextMenu mode="global" items={ITEMS} />);
      fireEvent(
        document,
        new MouseEvent("contextmenu", { bubbles: true, clientX: 1000, clientY: 700 }),
      );
      const menu = await screen.findByRole("menu");
      expect(menu.style.left).toBe("716px");
      expect(menu.style.top).toBe("560px");
      expect(menu.style.transformOrigin).toBe("right bottom");
    } finally {
      widthSpy.mockRestore();
      heightSpy.mockRestore();
    }
  });

  it("global 模式：renderHeader 顶栏插槽带分隔线，样式类可覆盖", async () => {
    render(
      <ContextMenu
        mode="global"
        items={ITEMS}
        renderHeader={() => <div data-header="">顶栏图标行</div>}
        separatorClassName="border-dashed"
        itemClassName="text-ui"
      />,
    );
    fireEvent(document, new MouseEvent("contextmenu", { bubbles: true }));
    const menu = await screen.findByRole("menu");
    expect(menu.querySelector("[data-header]")?.textContent).toBe("顶栏图标行");
    // 顶栏后自动补分隔线 + 条目分隔线，全部带上宿主覆盖类
    const separators = menu.querySelectorAll("[role='separator']");
    expect(separators.length).toBeGreaterThanOrEqual(2);
    separators.forEach((node) => expect(node).toHaveClass("border-dashed"));
    // 条目配色类追加到每个 menuitem
    expect(screen.getByRole("menuitem", { name: /重命名/ })).toHaveClass("text-ui");
  });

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
    // 打开时焦点落在面板容器上，不预设首项高亮；首次方向键才进入条目序列
    await waitFor(() => expect(screen.getByRole("menu")).toHaveFocus());
    expect(rename).not.toHaveFocus();

    fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: /重命名/ })).toHaveFocus();

    fireEvent.keyDown(screen.getByRole("menuitem", { name: /重命名/ }), { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: /删除/ })).toHaveFocus();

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

  it("移动端长按打开菜单，位移超过阈值则取消", () => {
    vi.useFakeTimers();
    try {
      render(
        <ContextMenu items={ITEMS}>
          <div>触摸卡片</div>
        </ContextMenu>,
      );
      const trigger = screen.getByText("触摸卡片").parentElement as HTMLElement;

      fireEvent.touchStart(trigger, { touches: [{ clientX: 40, clientY: 60 }] });
      act(() => vi.advanceTimersByTime(500));
      expect(screen.getByRole("menu")).toBeInTheDocument();

      fireEvent.touchStart(trigger, { touches: [{ clientX: 40, clientY: 60 }] });
      fireEvent.touchMove(trigger, { touches: [{ clientX: 80, clientY: 60 }] });
      act(() => vi.advanceTimersByTime(500));
      expect(screen.getAllByRole("menu")).toHaveLength(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("longPress=false 时长按不打开", () => {
    vi.useFakeTimers();
    try {
      render(
        <ContextMenu items={ITEMS} longPress={false}>
          <div>仅右键</div>
        </ContextMenu>,
      );
      fireEvent.touchStart(screen.getByText("仅右键").parentElement as HTMLElement, {
        touches: [{ clientX: 20, clientY: 20 }],
      });
      act(() => vi.advanceTimersByTime(600));

      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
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

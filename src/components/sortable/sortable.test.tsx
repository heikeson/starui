import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { reconcileOrder, Sortable, type SortableItem } from "./sortable";

const ITEMS: SortableItem[] = [
  { id: "a", content: "设计评审", label: "设计评审" },
  { id: "b", content: "接口联调", label: "接口联调" },
  { id: "c", content: "发布复盘", label: "发布复盘" },
];

describe("Sortable", () => {
  it("顺序对齐会移除未知与重复项，并追加新增项", () => {
    expect(reconcileOrder([...ITEMS, { id: "d", content: "新增" }], ["c", "x", "a", "c"])).toEqual([
      "c",
      "a",
      "b",
      "d",
    ]);
  });

  it("渲染语义列表、拖动说明与禁用项", () => {
    render(
      <Sortable
        items={[...ITEMS.slice(0, 2), { ...ITEMS[2], disabled: true }]}
        ariaLabel="今日任务"
      />,
    );

    expect(screen.getByRole("list", { name: "今日任务" })).toBeInTheDocument();
    expect(screen.getByText(/按空格抓取条目/)).toBeInTheDocument();
    expect(screen.getByRole("listitem", { name: "发布复盘" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    expect(screen.getByRole("listitem", { name: "发布复盘" })).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("listitem", { name: "设计评审" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("listitem", { name: "接口联调" })).toHaveAttribute("tabindex", "-1");
  });

  it("默认把指针拖动限制在容器内", () => {
    const { container } = render(<Sortable items={ITEMS} ariaLabel="今日任务" />);

    expect(container.querySelector("[data-star-sortable]")).toHaveAttribute(
      "data-drag-boundary",
      "container",
    );
    screen.getAllByRole("listitem").forEach((item) => {
      expect(item).toHaveAttribute("data-drag-boundary", "container");
    });
  });

  it("dragBoundary=none 时关闭容器限制", () => {
    const { container } = render(
      <Sortable items={ITEMS} ariaLabel="今日任务" dragBoundary="none" />,
    );

    expect(container.querySelector("[data-star-sortable]")).toHaveAttribute(
      "data-drag-boundary",
      "none",
    );
    screen.getAllByRole("listitem").forEach((item) => {
      expect(item).toHaveAttribute("data-drag-boundary", "none");
    });
  });

  it("未抓取时方向键只移动焦点，不改变顺序", () => {
    const onChange = vi.fn();
    render(<Sortable items={ITEMS} ariaLabel="今日任务" onValueChange={onChange} />);
    const first = screen.getByRole("listitem", { name: "设计评审" });
    const second = screen.getByRole("listitem", { name: "接口联调" });

    first.focus();
    fireEvent.keyDown(first, { key: "ArrowDown", code: "ArrowDown" });

    expect(second).toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("空格抓取后方向键移动并回写新顺序", async () => {
    const onChange = vi.fn();
    render(<Sortable items={ITEMS} ariaLabel="今日任务" onValueChange={onChange} />);
    const first = screen.getByRole("listitem", { name: "设计评审" });

    first.focus();
    fireEvent.keyDown(first, { key: " ", code: "Space" });
    fireEvent.keyDown(first, { key: "ArrowDown", code: "ArrowDown" });
    fireEvent.keyDown(first, { key: " ", code: "Space" });

    await waitFor(() => {
      expect(onChange).toHaveBeenLastCalledWith(
        ["b", "a", "c"],
        [
          ITEMS[1],
          ITEMS[0],
          ITEMS[2],
        ],
      );
    });
  });

  it("Esc 取消抓取时恢复抓取前的顺序", async () => {
    const onChange = vi.fn();
    render(<Sortable items={ITEMS} ariaLabel="今日任务" onValueChange={onChange} />);
    const first = screen.getByRole("listitem", { name: "设计评审" });

    first.focus();
    fireEvent.keyDown(first, { key: " ", code: "Space" });
    fireEvent.keyDown(first, { key: "End", code: "End" });
    fireEvent.keyDown(first, { key: "Escape", code: "Escape" });

    await waitFor(() => {
      expect(onChange).toHaveBeenLastCalledWith(
        ["a", "b", "c"],
        [ITEMS[0], ITEMS[1], ITEMS[2]],
      );
    });
  });

  it("键盘抓取后移出焦点会结束拖动并保留当前顺序", async () => {
    const onDragEnd = vi.fn();
    render(<Sortable items={ITEMS} ariaLabel="今日任务" onDragEnd={onDragEnd} />);
    const first = screen.getByRole("listitem", { name: "设计评审" });
    const second = screen.getByRole("listitem", { name: "接口联调" });

    first.focus();
    fireEvent.keyDown(first, { key: " ", code: "Space" });
    fireEvent.keyDown(first, { key: "ArrowDown", code: "ArrowDown" });
    second.focus();

    expect(onDragEnd).toHaveBeenCalledWith("a", ["b", "a", "c"]);
  });
});

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  getColumnAtPoint,
  moveBoardItem,
  normalizeBoardValue,
  SortableBoard,
  type SortableBoardColumn,
} from "./sortable-board";

const COLUMNS: SortableBoardColumn[] = [
  {
    id: "todo",
    title: "待处理",
    items: [
      { id: "design", content: "设计稿" },
      { id: "copy", content: "文案" },
    ],
  },
  {
    id: "doing",
    title: "进行中",
    items: [{ id: "build", content: "构建" }],
  },
];

describe("SortableBoard", () => {
  it("顺序对齐会移除未知与重复项，并补齐新增条目", () => {
    expect(
      normalizeBoardValue(
        [
          ...COLUMNS,
          {
            id: "done",
            title: "已完成",
            items: [{ id: "release", content: "发布" }],
          },
        ],
        {
          todo: ["copy", "missing", "design", "copy"],
          doing: ["build"],
          done: ["design"],
        },
      ),
    ).toEqual({
      todo: ["copy", "design"],
      doing: ["build"],
      done: ["release"],
    });
  });

  it("已跨列移动的条目不会被补回原列", () => {
    expect(
      normalizeBoardValue(COLUMNS, {
        todo: ["copy"],
        doing: ["build", "design"],
      }),
    ).toEqual({
      todo: ["copy"],
      doing: ["build", "design"],
    });
  });

  it("外部移动函数会从旧列移除并插入目标索引", () => {
    expect(
      moveBoardItem({ todo: ["design", "copy"], doing: ["build"] }, "design", "doing", 0),
    ).toEqual({
      todo: ["copy"],
      doing: ["design", "build"],
    });
  });

  it("渲染多列、空列与跨列拖动语义", () => {
    const { container } = render(
      <SortableBoard
        columns={[
          COLUMNS[0],
          COLUMNS[1],
          { id: "done", title: "已完成", items: [] },
        ]}
        ariaLabel="发布看板"
      />,
    );

    const board = container.querySelector<HTMLElement>(
      "[data-star-sortable-board]",
    );
    expect(screen.getByRole("group", { name: "发布看板" })).toBeInTheDocument();
    expect(board).toHaveAttribute("data-show-count", "true");
    expect(board).toHaveAttribute("data-highlight-drop-target", "true");
    expect(screen.getByRole("list", { name: "待处理 可排序列表" })).toBeInTheDocument();
    expect(screen.getByRole("listitem", { name: "设计稿" })).toHaveAttribute(
      "aria-roledescription",
      "可跨列拖动排序项",
    );
    expect(screen.getByLabelText("2 项")).toHaveAttribute(
      "data-star-sortable-board-count",
    );
    const todoColumn = container.querySelector<HTMLElement>(
      '[data-star-sortable-board-column="todo"]',
    );
    expect(todoColumn).toHaveAttribute("data-drop-target", "false");
    expect(todoColumn).toHaveAttribute("data-drop-allowed", "false");

    const empty = container.querySelector<HTMLElement>(
      "[data-star-sortable-board-empty]",
    );
    expect(empty).toHaveTextContent("拖到这里");
    expect(empty).toHaveAttribute("data-drop-target", "false");
    expect(empty).toHaveAttribute("data-drop-active", "false");
  });

  it("默认写入自适应列宽，并允许自定义列宽", () => {
    const { container, rerender } = render(<SortableBoard columns={COLUMNS} />);
    const getTodoColumn = () =>
      container.querySelector<HTMLElement>(
        '[data-star-sortable-board-column="todo"]',
      );

    expect(
      getTodoColumn()?.style.getPropertyValue(
        "--star-sortable-board-column-width",
      ),
    ).toBe("min(18rem, calc(100vw - 2.5rem))");

    rerender(<SortableBoard columns={COLUMNS} columnWidth="20rem" />);
    expect(
      getTodoColumn()?.style.getPropertyValue(
        "--star-sortable-board-column-width",
      ),
    ).toBe("20rem");
  });

  it("可以关闭列头计数与投放高亮", () => {
    const { container } = render(
      <SortableBoard
        columns={COLUMNS}
        showCount={false}
        highlightDropTarget={false}
      />,
    );

    const board = container.querySelector<HTMLElement>(
      "[data-star-sortable-board]",
    );
    expect(board).toHaveAttribute("data-show-count", "false");
    expect(board).toHaveAttribute("data-highlight-drop-target", "false");
    expect(
      container.querySelector("[data-star-sortable-board-count]"),
    ).not.toBeInTheDocument();
    expect(
      container.querySelector('[data-star-sortable-board-column="todo"]'),
    ).toHaveAttribute("data-drop-target", "false");
  });

  it("只在指针命中当前看板列时返回列 id", () => {
    const doc = document as Document & {
      elementFromPoint?: (x: number, y: number) => Element | null;
      elementsFromPoint?: (x: number, y: number) => Element[];
    };
    const originalElementFromPoint = doc.elementFromPoint;
    const originalElementsFromPoint = doc.elementsFromPoint;
    let hit: Element | null = null;
    let stack: Element[] = [];

    Object.defineProperty(doc, "elementFromPoint", {
      configurable: true,
      value: () => hit,
    });
    Object.defineProperty(doc, "elementsFromPoint", {
      configurable: true,
      value: () => stack,
    });

    const { container, unmount } = render(
      <SortableBoard
        columns={[
          COLUMNS[0],
          { id: "review", title: "待验收", items: [] },
        ]}
        ariaLabel="发布看板"
      />,
    );
    const root = container.querySelector<HTMLElement>(
      "[data-star-sortable-board]",
    );
    const reviewColumn = container.querySelector<HTMLElement>(
      '[data-star-sortable-board-column="review"]',
    );
    hit = container.querySelector("[data-star-sortable-board-empty]");

    try {
      expect(root).not.toBeNull();
      expect(getColumnAtPoint(root, { x: 40, y: 20 })).toBe("review");

      const draggedItem = document.createElement("li");
      reviewColumn?.append(draggedItem);
      hit = draggedItem;
      stack = [draggedItem, reviewColumn as Element];
      expect(getColumnAtPoint(root, { x: 40, y: 20 }, draggedItem)).toBe(
        "review",
      );

      stack = [draggedItem, document.createElement("div")];
      expect(getColumnAtPoint(root, { x: 40, y: 20 }, draggedItem)).toBeUndefined();

      const nestedBoard = document.createElement("div");
      nestedBoard.setAttribute("data-star-sortable-board", "");
      const nestedColumn = document.createElement("section");
      nestedColumn.setAttribute("data-star-sortable-board-column", "nested");
      nestedBoard.append(nestedColumn);
      root?.append(nestedBoard);
      hit = nestedColumn;
      expect(getColumnAtPoint(root, { x: 40, y: 20 })).toBeUndefined();

      hit = document.createElement("div");
      expect(getColumnAtPoint(root, { x: 40, y: 20 })).toBeUndefined();

      hit = null;
      expect(getColumnAtPoint(root, { x: 40, y: 20 })).toBeUndefined();
      expect(reviewColumn).toHaveAttribute("data-drop-target", "false");
    } finally {
      unmount();
      if (originalElementFromPoint) {
        Object.defineProperty(doc, "elementFromPoint", {
          configurable: true,
          value: originalElementFromPoint,
        });
      } else {
        Reflect.deleteProperty(doc, "elementFromPoint");
      }
      if (originalElementsFromPoint) {
        Object.defineProperty(doc, "elementsFromPoint", {
          configurable: true,
          value: originalElementsFromPoint,
        });
      } else {
        Reflect.deleteProperty(doc, "elementsFromPoint");
      }
    }
  });
});

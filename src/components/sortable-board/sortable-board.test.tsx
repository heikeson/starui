import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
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
    render(
      <SortableBoard
        columns={[
          COLUMNS[0],
          COLUMNS[1],
          { id: "done", title: "已完成", items: [] },
        ]}
        ariaLabel="发布看板"
      />,
    );

    expect(screen.getByRole("group", { name: "发布看板" })).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "待处理 可排序列表" })).toBeInTheDocument();
    expect(screen.getByRole("listitem", { name: "设计稿" })).toHaveAttribute(
      "aria-roledescription",
      "可跨列拖动排序项",
    );
    expect(screen.getByText("拖到这里")).toBeInTheDocument();
  });
});

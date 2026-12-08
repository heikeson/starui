import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  flattenTree,
  moveTreeNode,
  SortableTree,
  type SortableTreeNode,
} from "./sortable-tree";

const TREE: SortableTreeNode[] = [
  {
    id: "product",
    content: "产品",
    children: [
      {
        id: "design",
        content: "设计",
        children: [{ id: "tokens", content: "令牌" }],
      },
      { id: "engineering", content: "研发" },
    ],
  },
  { id: "operations", content: "运营" },
];

describe("SortableTree", () => {
  it("按展开状态扁平化深度与同级信息", () => {
    expect(flattenTree(TREE, ["product"]).map((row) => ({
      id: row.node.id,
      depth: row.depth,
      parentId: row.parentId,
      setSize: row.setSize,
    }))).toEqual([
      { id: "product", depth: 0, parentId: undefined, setSize: 2 },
      { id: "design", depth: 1, parentId: "product", setSize: 2 },
      { id: "engineering", depth: 1, parentId: "product", setSize: 2 },
      { id: "operations", depth: 0, parentId: undefined, setSize: 2 },
    ]);
  });

  it("支持移到目标前、后与内部", () => {
    const before = moveTreeNode(TREE, "operations", "design", "before");
    expect(before[0].children?.map((node) => node.id)).toEqual([
      "operations",
      "design",
      "engineering",
    ]);

    const after = moveTreeNode(TREE, "operations", "engineering", "after");
    expect(after[0].children?.map((node) => node.id)).toEqual([
      "design",
      "engineering",
      "operations",
    ]);

    const inside = moveTreeNode(TREE, "operations", "design", "inside");
    expect(inside[0].children?.[0].children?.map((node) => node.id)).toEqual([
      "tokens",
      "operations",
    ]);
  });

  it("禁止移动到自身或后代", () => {
    expect(moveTreeNode(TREE, "product", "design", "inside")).toBe(TREE);
    expect(moveTreeNode(TREE, "design", "design", "after")).toBe(TREE);
  });

  it("渲染树语义、层级与禁用拖动的层级", () => {
    render(
      <SortableTree
        items={TREE}
        defaultExpandedIds={["product"]}
        draggableLevels={[0]}
        ariaLabel="产品结构"
      />,
    );

    expect(screen.getByRole("tree", { name: "产品结构" })).toBeInTheDocument();
    expect(screen.getByRole("treeitem", { name: "设计" })).toHaveAttribute("aria-level", "2");
    expect(screen.getByRole("treeitem", { name: "产品" })).toHaveAttribute(
      "data-draggable",
      "true",
    );
    expect(screen.getByRole("treeitem", { name: "设计" })).toHaveAttribute(
      "data-draggable",
      "false",
    );
    expect(screen.getByRole("treeitem", { name: "产品" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("受控 value 未传 expandedIds 时默认展开全部父节点", () => {
    render(<SortableTree value={TREE} />);

    expect(screen.getByRole("treeitem", { name: "设计" })).toHaveAttribute(
      "aria-level",
      "2",
    );
    expect(screen.getByRole("treeitem", { name: "令牌" })).toHaveAttribute(
      "aria-level",
      "3",
    );
  });

  it("canDrag / indent / getNodeLabel 可编程", () => {
    render(
      <SortableTree
        items={TREE}
        defaultExpandedIds={["product", "design"]}
        indent={20}
        canDrag={(node) => node.id !== "engineering"}
        getNodeLabel={(node) => `节点-${node.id}`}
      />,
    );

    expect(screen.getByRole("treeitem", { name: "节点-engineering" })).toHaveAttribute(
      "data-draggable",
      "false",
    );
    const tokenRow = screen.getByRole("treeitem", { name: "节点-tokens" });
    expect(tokenRow.firstElementChild).toHaveStyle({ paddingLeft: "40px" });
  });
});

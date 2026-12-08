import { useState } from "react";
import {
  Button,
  SortableTree,
  Tag,
  type SortableTreeNode,
} from "@heikeson/starui";

const INITIAL_TREE: SortableTreeNode[] = [
  {
    id: "product",
    label: "产品中心",
    content: "产品中心",
    children: [
      {
        id: "design",
        label: "设计系统",
        content: "设计系统",
        children: [
          { id: "tokens", content: "令牌规范" },
          { id: "patterns", content: "模式库" },
        ],
      },
      { id: "research", content: "用户研究" },
    ],
  },
  {
    id: "engineering",
    label: "工程平台",
    content: "工程平台",
    children: [
      { id: "web", content: "Web 基建" },
      { id: "data", content: "数据服务" },
    ],
  },
  {
    id: "operations",
    label: "运营中台",
    content: "运营中台",
    children: [{ id: "campaign", content: "活动编排" }],
  },
  { id: "archive", content: "归档项目（锁定）", disabled: true },
];

type LevelMode = "all" | "root";

/** 多层级拖动排序：跨层级、层级白名单、最大深度、展开收起与键盘浏览。 */
export function SortableTreeDemo() {
  const [tree, setTree] = useState(INITIAL_TREE);
  const [levels, setLevels] = useState<LevelMode>("all");
  const [lastMoved, setLastMoved] = useState("尚未移动");

  return (
    <section className="w-full rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">产品结构</h3>
          <p className="mt-1 max-w-xl text-[11px] leading-relaxed text-[var(--star-fg-3)]">
            拖到行上方 / 下方调整同级顺序，拖到行中央放入节点内部；也可以拖到更深层级。
            聚焦后按左右键展开或进入子节点。
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tag size="small" color="primary">
            {levels === "all" ? "全部层级可拖" : "仅一级可拖"}
          </Tag>
          <Button
            type={levels === "all" ? "primary" : "default"}
            size="sm"
            onClick={() => setLevels("all")}
          >
            全部层级
          </Button>
          <Button
            type={levels === "root" ? "primary" : "default"}
            size="sm"
            onClick={() => setLevels("root")}
          >
            仅一级
          </Button>
          <Button type="default" size="sm" onClick={() => setTree(INITIAL_TREE)}>
            重置
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-w-0 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface-2)] p-3">
          <SortableTree
            value={tree}
            onValueChange={setTree}
            draggableLevels={levels === "root" ? [0] : undefined}
            maxDepth={3}
            indent={20}
            dragThreshold={4}
            autoScrollSpeed={14}
            previewWidth={380}
            onDrop={({ dragNode, targetNode, position, depth }) => {
              setLastMoved(
                `${dragNode.label ?? dragNode.id} → ${targetNode.label ?? targetNode.id} · ${position} · L${depth + 1}`,
              );
            }}
            renderItem={(node, state) => (
              <span className="flex min-w-0 items-center gap-2">
                <span className="min-w-0 flex-1 truncate text-[13px]">{node.content}</span>
                {node.children?.length ? (
                  <span className="shrink-0 rounded-full bg-[var(--star-surface-2)] px-1.5 py-0.5 font-mono text-[9px] tabular-nums text-[var(--star-fg-3)]">
                    {node.children.length}
                  </span>
                ) : null}
                {state.disabled ? (
                  <span className="shrink-0 rounded-full bg-[var(--star-surface-3)] px-1.5 py-0.5 text-[9px] text-[var(--star-fg-3)]">
                    锁定
                  </span>
                ) : (
                  <span className="shrink-0 font-mono text-[9px] text-[var(--star-fg-3)]">
                    L{state.depth + 1}
                  </span>
                )}
              </span>
            )}
            ariaLabel="产品结构"
          />
        </div>

        <aside className="flex min-w-0 flex-col gap-3 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] p-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--star-fg-3)]">
              最近移动
            </p>
            <p className="mt-1 truncate text-sm font-medium">{lastMoved}</p>
          </div>
          <div className="grid gap-2 text-[11px] leading-relaxed text-[var(--star-fg-2)]">
            <p>
              <code className="font-mono text-[10px]">draggableLevels</code>
              控制哪些深度可以开始拖动，默认全部。
            </p>
            <p>
              <code className="font-mono text-[10px]">maxDepth=3</code>
              限制落点深度，超出后自动退回前 / 后插入。
            </p>
            <p>
              <code className="font-mono text-[10px]">onDrop</code>
              回传目标节点、位置、深度与完整新树。
            </p>
            <p>锁定节点仍可作为投放参照，但自身不能被拖动。</p>
          </div>
          <Tag size="small" color="outline" className="self-start">
            鼠标 + 键盘
          </Tag>
        </aside>
      </div>
    </section>
  );
}

import { useState } from "react";
import {
  Button,
  SortableTree,
  Tag,
  type SortableTreeNode,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

const INITIAL_TREE: SortableTreeNode[] = [
  {
    id: "product",
    label: "product",
    content: "product",
    children: [
      {
        id: "design",
        label: "design",
        content: "design",
        children: [
          { id: "tokens", content: "tokens" },
          { id: "patterns", content: "patterns" },
        ],
      },
      { id: "research", content: "research" },
    ],
  },
  {
    id: "engineering",
    label: "engineering",
    content: "engineering",
    children: [
      { id: "web", content: "web" },
      { id: "data", content: "data" },
    ],
  },
  {
    id: "operations",
    label: "operations",
    content: "operations",
    children: [{ id: "campaign", content: "campaign" }],
  },
  { id: "archive", content: "archive", disabled: true },
];

type LevelMode = "all" | "root";

/** 多层级拖动排序：跨层级、层级白名单、最大深度、展开收起与键盘浏览。 */
export function SortableTreeDemo() {
  const { t } = useI18n();
  const [tree, setTree] = useState(INITIAL_TREE);
  const [levels, setLevels] = useState<LevelMode>("all");
  const [lastMoved, setLastMoved] = useState<{
    dragId: string;
    targetId: string;
    position: string;
    depth: number;
  } | null>(null);

  const labels: Record<string, string> = {
    product: t("产品中心", "Product"),
    design: t("设计系统", "Design System"),
    tokens: t("令牌规范", "Token Guidelines"),
    patterns: t("模式库", "Pattern Library"),
    research: t("用户研究", "User Research"),
    engineering: t("工程平台", "Engineering Platform"),
    web: t("Web 基建", "Web Infrastructure"),
    data: t("数据服务", "Data Services"),
    operations: t("运营中台", "Operations Hub"),
    campaign: t("活动编排", "Campaign Orchestration"),
    archive: t("归档项目（锁定）", "Archived projects (locked)"),
  };

  const nodeText = (node: SortableTreeNode) => {
    const key = typeof node.content === "string" ? node.content : node.id;
    return labels[key] ?? key;
  };

  return (
    <section className="w-full rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">{t("产品结构", "Product structure")}</h3>
          <p className="mt-1 max-w-xl text-[11px] leading-relaxed text-[var(--star-fg-3)]">
            {t(
              "拖到行上方 / 下方调整同级顺序，拖到行中央放入节点内部；也可以拖到更深层级。聚焦后按左右键展开或进入子节点。",
              "Drag above or below a row to reorder siblings, or onto the middle of a row to nest inside; you can also drop deeper. With a row focused, press Left / Right to collapse or enter child nodes.",
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tag size="small" color="primary">
            {levels === "all"
              ? t("全部层级可拖", "All levels draggable")
              : t("仅一级可拖", "Root level only")}
          </Tag>
          <Button
            type={levels === "all" ? "primary" : "default"}
            size="sm"
            onClick={() => setLevels("all")}
          >
            {t("全部层级", "All levels")}
          </Button>
          <Button
            type={levels === "root" ? "primary" : "default"}
            size="sm"
            onClick={() => setLevels("root")}
          >
            {t("仅一级", "Root only")}
          </Button>
          <Button type="default" size="sm" onClick={() => setTree(INITIAL_TREE)}>
            {t("重置", "Reset")}
          </Button>
        </div>
      </div>

      <div className="pg-demo-grid">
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
            getNodeLabel={(node) => nodeText(node)}
            onDrop={({ dragNode, targetNode, position, depth }) => {
              setLastMoved({
                dragId: dragNode.id,
                targetId: targetNode.id,
                position,
                depth,
              });
            }}
            renderItem={(node, state) => (
              <span className="flex min-w-0 items-center gap-2">
                <span className="min-w-0 flex-1 truncate text-[13px]">{nodeText(node)}</span>
                {node.children?.length ? (
                  <span className="shrink-0 rounded-full bg-[var(--star-surface-2)] px-1.5 py-0.5 font-mono text-[9px] tabular-nums text-[var(--star-fg-3)]">
                    {node.children.length}
                  </span>
                ) : null}
                {state.disabled ? (
                  <span className="shrink-0 rounded-full bg-[var(--star-surface-3)] px-1.5 py-0.5 text-[9px] text-[var(--star-fg-3)]">
                    {t("锁定", "Locked")}
                  </span>
                ) : (
                  <span className="shrink-0 font-mono text-[9px] text-[var(--star-fg-3)]">
                    L{state.depth + 1}
                  </span>
                )}
              </span>
            )}
            ariaLabel={t("产品结构", "Product structure")}
          />
        </div>

        <aside className="flex min-w-0 flex-col gap-3 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] p-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--star-fg-3)]">
              {t("最近移动", "Last moved")}
            </p>
            <p className="mt-1 truncate text-sm font-medium">
              {lastMoved
                ? `${labels[lastMoved.dragId] ?? lastMoved.dragId} → ${labels[lastMoved.targetId] ?? lastMoved.targetId} · ${lastMoved.position} · L${lastMoved.depth + 1}`
                : t("尚未移动", "Not moved yet")}
            </p>
          </div>
          <div className="grid gap-2 text-[11px] leading-relaxed text-[var(--star-fg-2)]">
            <p>
              <code className="font-mono text-[10px]">draggableLevels</code>
              {t(
                "控制哪些深度可以开始拖动，默认全部。",
                "controls which depths can start dragging; all levels by default.",
              )}
            </p>
            <p>
              <code className="font-mono text-[10px]">maxDepth=3</code>
              {t(
                "限制落点深度，超出后自动退回前 / 后插入。",
                "caps drop depth; deeper drops fall back to before / after insertion.",
              )}
            </p>
            <p>
              <code className="font-mono text-[10px]">onDrop</code>
              {t(
                "回传目标节点、位置、深度与完整新树。",
                "reports the target node, position, depth, and the full new tree.",
              )}
            </p>
            <p>
              {t(
                "锁定节点仍可作为投放参照，但自身不能被拖动。",
                "Locked nodes can still be drop targets but cannot be dragged themselves.",
              )}
            </p>
          </div>
          <Tag size="small" color="outline" className="self-start">
            {t("鼠标 + 键盘", "Mouse + keyboard")}
          </Tag>
        </aside>
      </div>
    </section>
  );
}

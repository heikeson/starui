import { useState } from "react";
import {
  Button,
  SortableBoard,
  Switch,
  Tag,
  type SortableBoardColumn,
  type SortableBoardValue,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

const INITIAL_VALUE: SortableBoardValue = {
  backlog: ["search", "empty"],
  doing: ["chart", "sortable"],
  done: ["theme", "legacy"],
  review: [],
};

/** 跨列拖动排序：列内重排、跨列移动、空列投放与键盘操作。 */
export function SortableBoardDemo() {
  const { t } = useI18n();
  const [value, setValue] = useState(INITIAL_VALUE);
  const [showCount, setShowCount] = useState(true);
  const [highlightDropTarget, setHighlightDropTarget] = useState(true);
  const [wideColumns, setWideColumns] = useState(false);

  const columns: SortableBoardColumn[] = [
    {
      id: "backlog",
      title: t("待排期", "Backlog"),
      description: t("拖到中间列开始处理。", "Drag into the middle column to start."),
      items: [
        { id: "search", content: t("搜索结果优化", "Search results tuning") },
        { id: "empty", content: t("空状态补齐", "Empty states") },
      ],
    },
    {
      id: "doing",
      title: t("进行中", "In progress"),
      description: t("最多同时处理三项。", "At most three at a time."),
      items: [
        { id: "chart", content: t("图表组件", "Chart components") },
        { id: "sortable", content: t("拖动排序", "Drag sorting") },
      ],
    },
    {
      id: "done",
      title: t("已完成", "Done"),
      description: t("已验收项；锁定条目不可拖动。", "Accepted items; locked cards cannot be dragged."),
      items: [
        { id: "theme", content: t("主题令牌", "Theme tokens") },
        { id: "legacy", content: t("旧版规范（锁定）", "Legacy spec (locked)"), disabled: true },
      ],
    },
    {
      id: "review",
      title: t("待验收", "In review"),
      description: t("空列会提示松手放入。", "An empty column prompts you to drop."),
      items: [],
    },
  ];

  return (
    <section className="w-full min-w-0 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">{t("迭代看板", "Iteration board")}</h3>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--star-fg-3)]">
            {t(
              "拖动卡片跨列移动；列宽在窄屏自动收敛，宽屏保持稳定。空列悬停会提示松手放入。",
              "Drag cards across columns; column widths tighten on narrow screens and stay stable on wide ones. Hovering an empty column prompts you to drop.",
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tag size="small" color="primary">
            {t(
              `${Object.values(value).flat().length} 张卡片`,
              `${Object.values(value).flat().length} cards`,
            )}
          </Tag>
          <Button type="default" size="sm" onClick={() => setValue(INITIAL_VALUE)}>
            {t("重置看板", "Reset board")}
          </Button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface-2)] px-3 py-2">
        <span className="flex items-center gap-2 text-[11px] text-[var(--star-fg-2)]">
          <Switch
            size="sm"
            checked={showCount}
            onCheckedChange={setShowCount}
            aria-label={t("显示列头计数", "Show column header counts")}
          />
          {t("列头计数", "Header count")}
        </span>
        <span className="flex items-center gap-2 text-[11px] text-[var(--star-fg-2)]">
          <Switch
            size="sm"
            checked={highlightDropTarget}
            onCheckedChange={setHighlightDropTarget}
            aria-label={t("高亮投放列", "Highlight the drop column")}
          />
          {t("投放高亮", "Drop highlight")}
        </span>
        <span className="flex items-center gap-2 text-[11px] text-[var(--star-fg-2)]">
          <Switch
            size="sm"
            checked={wideColumns}
            onCheckedChange={setWideColumns}
            aria-label={t("切换宽列", "Toggle wide columns")}
          />
          {t("宽列", "Wide columns")}
        </span>
        <span className="text-[10px] text-[var(--star-fg-3)]">
          {wideColumns
            ? "columnWidth: 22rem"
            : t("columnWidth: 默认自适应", "columnWidth: default auto")}
        </span>
      </div>

      <SortableBoard
        columns={columns}
        value={value}
        onValueChange={setValue}
        ariaLabel={t("迭代看板", "Iteration board")}
        columnWidth={wideColumns ? "min(22rem, calc(100vw - 2.5rem))" : undefined}
        showCount={showCount}
        highlightDropTarget={highlightDropTarget}
      />
    </section>
  );
}

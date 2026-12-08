import { useState } from "react";
import {
  Button,
  SortableBoard,
  Switch,
  Tag,
  type SortableBoardColumn,
  type SortableBoardValue,
} from "@heikeson/starui";

const COLUMNS: SortableBoardColumn[] = [
  {
    id: "backlog",
    title: "待排期",
    description: "拖到中间列开始处理。",
    items: [
      { id: "search", content: "搜索结果优化" },
      { id: "empty", content: "空状态补齐" },
    ],
  },
  {
    id: "doing",
    title: "进行中",
    description: "最多同时处理三项。",
    items: [
      { id: "chart", content: "图表组件" },
      { id: "sortable", content: "拖动排序" },
    ],
  },
  {
    id: "done",
    title: "已完成",
    description: "已验收项；锁定条目不可拖动。",
    items: [
      { id: "theme", content: "主题令牌" },
      { id: "legacy", content: "旧版规范（锁定）", disabled: true },
    ],
  },
  {
    id: "review",
    title: "待验收",
    description: "空列会提示松手放入。",
    items: [],
  },
];

const INITIAL_VALUE: SortableBoardValue = {
  backlog: ["search", "empty"],
  doing: ["chart", "sortable"],
  done: ["theme", "legacy"],
  review: [],
};

/** 跨列拖动排序：列内重排、跨列移动、空列投放与键盘操作。 */
export function SortableBoardDemo() {
  const [value, setValue] = useState(INITIAL_VALUE);
  const [showCount, setShowCount] = useState(true);
  const [highlightDropTarget, setHighlightDropTarget] = useState(true);
  const [wideColumns, setWideColumns] = useState(false);

  return (
    <section className="w-full min-w-0 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold">迭代看板</h3>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--star-fg-3)]">
            拖动卡片跨列移动；列宽在窄屏自动收敛，宽屏保持稳定。空列悬停会提示松手放入。
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tag size="small" color="primary">
            {Object.values(value).flat().length} 张卡片
          </Tag>
          <Button type="default" size="sm" onClick={() => setValue(INITIAL_VALUE)}>
            重置看板
          </Button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface-2)] px-3 py-2">
        <span className="flex items-center gap-2 text-[11px] text-[var(--star-fg-2)]">
          <Switch
            size="sm"
            checked={showCount}
            onCheckedChange={setShowCount}
            aria-label="显示列头计数"
          />
          列头计数
        </span>
        <span className="flex items-center gap-2 text-[11px] text-[var(--star-fg-2)]">
          <Switch
            size="sm"
            checked={highlightDropTarget}
            onCheckedChange={setHighlightDropTarget}
            aria-label="高亮投放列"
          />
          投放高亮
        </span>
        <span className="flex items-center gap-2 text-[11px] text-[var(--star-fg-2)]">
          <Switch
            size="sm"
            checked={wideColumns}
            onCheckedChange={setWideColumns}
            aria-label="切换宽列"
          />
          宽列
        </span>
        <span className="text-[10px] text-[var(--star-fg-3)]">
          {wideColumns ? "columnWidth: 22rem" : "columnWidth: 默认自适应"}
        </span>
      </div>

      <SortableBoard
        columns={COLUMNS}
        value={value}
        onValueChange={setValue}
        ariaLabel="迭代看板"
        columnWidth={wideColumns ? "min(22rem, calc(100vw - 2.5rem))" : undefined}
        showCount={showCount}
        highlightDropTarget={highlightDropTarget}
      />
    </section>
  );
}

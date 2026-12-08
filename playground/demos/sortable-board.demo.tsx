import { useState } from "react";
import {
  Button,
  SortableBoard,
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
    description: "本迭代已验收。",
    items: [{ id: "theme", content: "主题令牌" }],
  },
  {
    id: "archive",
    title: "归档",
    description: "锁定列，只接收指定条目。",
    items: [{ id: "legacy", content: "旧版规范（锁定）", disabled: true }],
    disabled: true,
  },
];

const INITIAL_VALUE: SortableBoardValue = {
  backlog: ["search", "empty"],
  doing: ["chart", "sortable"],
  done: ["theme"],
  archive: ["legacy"],
};

/** 跨列拖动排序：列内重排、跨列移动、空列投放与键盘操作。 */
export function SortableBoardDemo() {
  const [value, setValue] = useState(INITIAL_VALUE);

  return (
    <section className="w-full rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">迭代看板</h3>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--star-fg-3)]">
            拖动卡片跨列移动；聚焦后按空格抓取，左右方向键换列，上下方向键调整列内顺序。
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Tag size="small" color="primary">
            {Object.values(value).flat().length} 张卡片
          </Tag>
          <Button type="default" size="sm" onClick={() => setValue(INITIAL_VALUE)}>
            重置看板
          </Button>
        </div>
      </div>

      <SortableBoard
        columns={COLUMNS}
        value={value}
        onValueChange={setValue}
        ariaLabel="迭代看板"
      />
    </section>
  );
}

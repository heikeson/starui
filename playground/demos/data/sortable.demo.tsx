import { useState } from "react";
import {
  Button,
  Segmented,
  Sortable,
  Tag,
  type SortableItem,
  type SortableProps,
} from "@heikeson/starui";

type DragBoundary = NonNullable<SortableProps["dragBoundary"]>;

const TASKS: SortableItem[] = [
  { id: "design", label: "设计走查", content: "设计走查" },
  { id: "api", label: "接口联调", content: "接口联调" },
  { id: "qa", label: "回归测试", content: "回归测试" },
  { id: "release", label: "发布复盘", content: "发布复盘" },
  { id: "archive", label: "归档", content: "归档（锁定）", disabled: true },
];

const INITIAL_IDS = ["design", "api", "qa", "release", "archive"];

/** 拖动排序：受控顺序、键盘抓取、禁用项与横向列表。 */
export function SortableDemo() {
  const [ids, setIds] = useState(INITIAL_IDS);
  const [dragBoundary, setDragBoundary] = useState<DragBoundary>("container");

  return (
    <div className="flex w-full flex-col gap-5">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold">迭代任务</h3>
            <p className="mt-1 text-[11px] text-[var(--star-fg-3)]">
              拖动条目，或聚焦后按空格抓取、方向键移动、再按空格放下。切换拖动边界可对比容器约束与自由拖动。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Segmented
              size="sm"
              options={[
                { value: "container", label: "限制在容器内" },
                { value: "none", label: "自由拖动" },
              ]}
              value={dragBoundary}
              onValueChange={(value) => setDragBoundary(value as DragBoundary)}
              aria-label="拖动边界"
            />
            <Tag size="small" color="primary">
              {ids.length} 项
            </Tag>
            <Button
              type="default"
              size="sm"
              onClick={() => setIds(INITIAL_IDS)}
            >
              重置顺序
            </Button>
          </div>
        </div>

        <Sortable
          items={TASKS}
          value={ids}
          onValueChange={(next) => setIds(next)}
          dragBoundary={dragBoundary}
          ariaLabel="迭代任务"
        />

        <p className="mt-3 text-xs text-[var(--star-fg-3)]">
          {dragBoundary === "container"
            ? "当前限制在列表可视容器内拖动。"
            : "当前为自由拖动，指针可以离开列表容器。"}
          当前顺序：{ids.join(" → ")}
        </p>
      </section>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
        <div className="mb-4">
          <h3 className="text-sm font-semibold">横向排序</h3>
          <p className="mt-1 text-[11px] text-[var(--star-fg-3)]">
            orientation=&quot;horizontal&quot;，超出宽度时列表自身横向滚动；拖动边界跟随上方开关。
          </p>
        </div>
        <Sortable
          items={[
            { id: "draft", content: "草稿" },
            { id: "review", content: "评审" },
            { id: "build", content: "构建" },
            { id: "canary", content: "灰度" },
            { id: "stable", content: "全量" },
          ]}
          orientation="horizontal"
          dragBoundary={dragBoundary}
          ariaLabel="发布阶段"
          gap="0.5rem"
        />
      </section>
    </div>
  );
}

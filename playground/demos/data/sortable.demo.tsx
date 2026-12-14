import { useState } from "react";
import {
  Button,
  Segmented,
  Sortable,
  Tag,
  type SortableItem,
  type SortableProps,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

type DragBoundary = NonNullable<SortableProps["dragBoundary"]>;

const INITIAL_IDS = ["design", "api", "qa", "release", "archive"];

/** 拖动排序：受控顺序、键盘抓取、禁用项与横向列表。 */
export function SortableDemo() {
  const { t } = useI18n();
  const [ids, setIds] = useState(INITIAL_IDS);
  const [dragBoundary, setDragBoundary] = useState<DragBoundary>("container");

  const tasks: SortableItem[] = [
    { id: "design", label: t("设计走查", "Design review"), content: t("设计走查", "Design review") },
    { id: "api", label: t("接口联调", "API integration"), content: t("接口联调", "API integration") },
    { id: "qa", label: t("回归测试", "Regression testing"), content: t("回归测试", "Regression testing") },
    { id: "release", label: t("发布复盘", "Release retro"), content: t("发布复盘", "Release retro") },
    {
      id: "archive",
      label: t("归档", "Archive"),
      content: t("归档（锁定）", "Archive (locked)"),
      disabled: true,
    },
  ];

  return (
    <div className="flex w-full flex-col gap-5">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold">{t("迭代任务", "Iteration tasks")}</h3>
            <p className="mt-1 text-[11px] text-[var(--star-fg-3)]">
              {t(
                "拖动条目，或聚焦后按空格抓取、方向键移动、再按空格放下。切换拖动边界可对比容器约束与自由拖动。",
                "Drag an item, or focus it and press space to pick up, move with the arrow keys and press space to drop. Switch the drag boundary to compare container clamping with free dragging.",
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Segmented
              size="sm"
              options={[
                { value: "container", label: t("限制在容器内", "Inside container") },
                { value: "none", label: t("自由拖动", "Free drag") },
              ]}
              value={dragBoundary}
              onValueChange={(value) => setDragBoundary(value as DragBoundary)}
              aria-label={t("拖动边界", "Drag boundary")}
            />
            <Tag size="small" color="primary">
              {t(`${ids.length} 项`, `${ids.length} items`)}
            </Tag>
            <Button
              type="default"
              size="sm"
              onClick={() => setIds(INITIAL_IDS)}
            >
              {t("重置顺序", "Reset order")}
            </Button>
          </div>
        </div>

        <Sortable
          items={tasks}
          value={ids}
          onValueChange={(next) => setIds(next)}
          dragBoundary={dragBoundary}
          ariaLabel={t("迭代任务", "Iteration tasks")}
        />

        <p className="mt-3 text-xs text-[var(--star-fg-3)]">
          {dragBoundary === "container"
            ? t("当前限制在列表可视容器内拖动。", "Dragging is currently limited to the visible list container.")
            : t("当前为自由拖动，指针可以离开列表容器。", "Dragging is currently free; the pointer can leave the list container.")}
          {t("当前顺序：", "Current order: ")}
          {ids.join(" → ")}
        </p>
      </section>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
        <div className="mb-4">
          <h3 className="text-sm font-semibold">{t("横向排序", "Horizontal sorting")}</h3>
          <p className="mt-1 text-[11px] text-[var(--star-fg-3)]">
            {t(
              "orientation=\"horizontal\"，超出宽度时列表自身横向滚动；拖动边界跟随上方开关。",
              "orientation=\"horizontal\" makes the list scroll sideways past the available width; the drag boundary follows the switch above.",
            )}
          </p>
        </div>
        <Sortable
          items={[
            { id: "draft", content: t("草稿", "Draft") },
            { id: "review", content: t("评审", "Review") },
            { id: "build", content: t("构建", "Build") },
            { id: "canary", content: t("灰度", "Canary") },
            { id: "stable", content: t("全量", "Full rollout") },
          ]}
          orientation="horizontal"
          dragBoundary={dragBoundary}
          ariaLabel={t("发布阶段", "Release stages")}
          gap="0.5rem"
        />
      </section>
    </div>
  );
}

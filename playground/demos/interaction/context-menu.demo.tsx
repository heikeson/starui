import { useState } from "react";
import {
  ContextMenu,
  Tag,
  type ContextMenuEntry,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 上下文菜单：右键 / 长按 / 键盘触发、portal 视口夹取、方向键循环与危险项。 */
export function ContextMenuDemo() {
  const { t } = useI18n();
  const [lastAction, setLastAction] = useState<
    | { source: "card"; cardId: string; itemId: string }
    | { source: "toolbar"; itemId: string }
    | null
  >(null);

  const cards = [
    {
      id: "design-system",
      title: t("StarUI 设计系统", "StarUI Design System"),
      meta: t("12 个组件 · 刚刚更新", "12 components · Updated just now"),
    },
    {
      id: "growth",
      title: t("增长实验看板", "Growth Experiment Board"),
      meta: t("4 个视图 · 3 位协作者", "4 views · 3 collaborators"),
    },
  ];

  const items: ContextMenuEntry[] = [
    { id: "group-edit", type: "label", label: t("编辑", "Edit") },
    { id: "rename", label: t("重命名", "Rename"), shortcut: "F2", icon: "✎" },
    { id: "duplicate", label: t("创建副本", "Duplicate"), shortcut: "⌘D", icon: "⧉" },
    { id: "sep-1", type: "separator" },
    { id: "group-share", type: "label", label: t("共享", "Share") },
    { id: "copy-link", label: t("复制链接", "Copy link"), shortcut: "⌘L", icon: "↗" },
    { id: "locked", label: t("转移所有权", "Transfer ownership"), disabled: true, icon: "⊘" },
    { id: "sep-2", type: "separator" },
    { id: "delete", label: t("删除项目", "Delete item"), danger: true, icon: "×" },
  ];

  const toolbarItems: ContextMenuEntry[] = [
    { id: "refresh", label: t("刷新数据", "Refresh data"), shortcut: "R", icon: "↻" },
    { id: "export", label: t("导出 CSV", "Export CSV"), icon: "↓" },
    { id: "sep", type: "separator" },
    { id: "archive", label: t("归档", "Archive"), danger: true, icon: "□" },
  ];

  const lastActionText = !lastAction
    ? t("等待选择", "Waiting for selection")
    : lastAction.source === "card"
      ? `${cards.find((card) => card.id === lastAction.cardId)?.title ?? ""} · ${lastAction.itemId}`
      : `${t("更多操作", "More actions")} · ${lastAction.itemId}`;

  return (
    <section className="w-full rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">{t("项目操作", "Project actions")}</h3>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--star-fg-3)]">
            {t(
              "桌面在卡片任意位置右键或按 Shift+F10；移动端长按卡片打开。菜单支持 Home / End、方向键、Esc 与禁用项跳过。",
              "Right-click anywhere on a card or press Shift+F10 on desktop; long-press a card on mobile. The menu supports Home / End, arrow keys, Esc, and skipping disabled items.",
            )}
          </p>
        </div>
        <Tag size="small" color="primary">
          {lastActionText}
        </Tag>
      </div>

      <div className="pg-demo-grid">
        {cards.map((card) => (
          <ContextMenu
            key={card.id}
            items={items}
            boundaryPadding={12}
            onSelect={(item) =>
              setLastAction({ source: "card", cardId: card.id, itemId: item.id })
            }
          >
            <article className="min-w-0 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface-2)] p-4 outline-none transition-colors hover:border-[var(--star-border-strong)]">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-semibold">{card.title}</h4>
                  <p className="mt-1 text-[11px] text-[var(--star-fg-3)]">{card.meta}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-[var(--star-radius-sm)] bg-[var(--star-surface)] font-mono text-xs text-[var(--star-fg-3)]"
                >
                  ⋯
                </span>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="h-1.5 flex-1 rounded-full bg-[var(--star-primary)]/25" />
                <span className="h-1.5 w-10 rounded-full bg-[var(--star-primary)]/55" />
                <span className="h-1.5 w-6 rounded-full bg-[var(--star-border)]" />
              </div>
            </article>
          </ContextMenu>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--star-radius-md)] border border-dashed border-[var(--star-border)] px-3 py-2">
        <p className="text-[11px] text-[var(--star-fg-3)]">
          <code className="font-mono">trigger=&quot;click&quot;</code>
          {t("适合工具栏的「更多」入口。", 'is suited for a toolbar "More" entry.')}
        </p>
        <ContextMenu
          items={toolbarItems}
          trigger="click"
          offset={8}
          menuLabel={t("更多操作", "More actions")}
          onSelect={(item) =>
            setLastAction({ source: "toolbar", itemId: item.id })
          }
        >
          <span className="inline-flex h-8 cursor-pointer items-center rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] px-3 text-xs font-medium">
            {t("更多操作", "More actions")}
          </span>
        </ContextMenu>
      </div>
    </section>
  );
}

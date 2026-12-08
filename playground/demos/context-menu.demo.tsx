import { useState } from "react";
import {
  ContextMenu,
  Tag,
  type ContextMenuEntry,
} from "@heikeson/starui";

const ITEMS: ContextMenuEntry[] = [
  { id: "group-edit", type: "label", label: "编辑" },
  { id: "rename", label: "重命名", shortcut: "F2", icon: "✎" },
  { id: "duplicate", label: "创建副本", shortcut: "⌘D", icon: "⧉" },
  { id: "sep-1", type: "separator" },
  { id: "group-share", type: "label", label: "共享" },
  { id: "copy-link", label: "复制链接", shortcut: "⌘L", icon: "↗" },
  { id: "locked", label: "转移所有权", disabled: true, icon: "⊘" },
  { id: "sep-2", type: "separator" },
  { id: "delete", label: "删除项目", danger: true, icon: "×" },
];

const TOOLBAR_ITEMS: ContextMenuEntry[] = [
  { id: "refresh", label: "刷新数据", shortcut: "R", icon: "↻" },
  { id: "export", label: "导出 CSV", icon: "↓" },
  { id: "sep", type: "separator" },
  { id: "archive", label: "归档", danger: true, icon: "□" },
];

/** 上下文菜单：右键 / 长按 / 键盘触发、portal 视口夹取、方向键循环与危险项。 */
export function ContextMenuDemo() {
  const [lastAction, setLastAction] = useState("等待选择");

  return (
    <section className="w-full rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">项目操作</h3>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--star-fg-3)]">
            桌面在卡片任意位置右键或按 Shift+F10；移动端长按卡片打开。菜单支持
            Home / End、方向键、Esc 与禁用项跳过。
          </p>
        </div>
        <Tag size="small" color="primary">
          {lastAction}
        </Tag>
      </div>

      <div className="pg-demo-grid">
        {[
          {
            id: "design-system",
            title: "StarUI 设计系统",
            meta: "12 个组件 · 刚刚更新",
          },
          {
            id: "growth",
            title: "增长实验看板",
            meta: "4 个视图 · 3 位协作者",
          },
        ].map((card) => (
          <ContextMenu
            key={card.id}
            items={ITEMS}
            boundaryPadding={12}
            onSelect={(item) => setLastAction(`${card.title} · ${item.id}`)}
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
          适合工具栏的「更多」入口。
        </p>
        <ContextMenu
          items={TOOLBAR_ITEMS}
          trigger="click"
          offset={8}
          menuLabel="更多操作"
          onSelect={(item) => setLastAction(`更多操作 · ${item.id}`)}
        >
          <span className="inline-flex h-8 cursor-pointer items-center rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] px-3 text-xs font-medium">
            更多操作
          </span>
        </ContextMenu>
      </div>
    </section>
  );
}

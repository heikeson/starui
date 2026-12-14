import { useState } from "react";
import { Button, Command, CommandDialog, Icon, Tag, type CommandItem } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 命令面板：输入过滤、分组、方向键移动与 Ctrl+K 弹窗。 */
export function CommandDemo() {
  const { t } = useI18n();
  const items: CommandItem[] = [
    {
      id: "new-post",
      label: t("新建文章", "New post"),
      description: t("从空白草稿开始", "Start from a blank draft"),
      group: t("内容", "Content"),
      shortcut: "N",
      icon: <Icon name="plus" size={16} />,
    },
    {
      id: "archive",
      label: t("打开归档", "Open archive"),
      description: t("按年份浏览全部文章", "Browse all posts by year"),
      group: t("页面", "Pages"),
      icon: <Icon name="calendar" size={16} />,
    },
    {
      id: "settings",
      label: t("站点设置", "Site settings"),
      description: t("标题、主题与导航", "Title, theme and navigation"),
      group: t("设置", "Settings"),
      keywords: [t("配置", "config"), t("主题", "theme")],
      icon: <Icon name="settings" size={16} />,
    },
    {
      id: "delete",
      label: t("清空回收站", "Empty trash"),
      description: t("需要管理员权限", "Requires admin permissions"),
      group: t("设置", "Settings"),
      disabled: true,
      icon: <Icon name="trash" size={16} />,
    },
  ];
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedLabel = selectedId
    ? items.find((item) => item.id === selectedId)?.label ?? selectedId
    : t("未选择", "None selected");

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setOpen(true)}>{t("打开命令面板", "Open command palette")}</Button>
        <Tag color={selectedId ? "success" : "default"}>{selectedLabel}</Tag>
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        {t(
          "输入时命中词会高亮，方向键移动的选中块会在条目间滑动。",
          "Matched terms are highlighted while typing, and the selection block slides between items with the arrow keys.",
        )}
      </p>

      <Command
        items={items}
        onSelect={(item) => setSelectedId(item.id)}
        footer={
          <>
            <span>{t("↑↓ 移动 · Enter 选择 · Esc 关闭", "↑↓ move · Enter select · Esc close")}</span>
            <span>{t(`共 ${items.length} 项`, `${items.length} items`)}</span>
          </>
        }
      />

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={t("全局搜索", "Global search")}
        description={t("搜索文章、页面与设置", "Search posts, pages and settings")}
        items={items}
        onSelect={(item) => {
          setSelectedId(item.id);
          setOpen(false);
        }}
      />
    </div>
  );
}

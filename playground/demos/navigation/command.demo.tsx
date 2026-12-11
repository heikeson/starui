import { useState } from "react";
import { Button, Command, CommandDialog, Icon, Tag, type CommandItem } from "@heikeson/starui";

const ITEMS: CommandItem[] = [
  {
    id: "new-post",
    label: "新建文章",
    description: "从空白草稿开始",
    group: "内容",
    shortcut: "N",
    icon: <Icon name="plus" size={16} />,
  },
  {
    id: "archive",
    label: "打开归档",
    description: "按年份浏览全部文章",
    group: "页面",
    icon: <Icon name="calendar" size={16} />,
  },
  {
    id: "settings",
    label: "站点设置",
    description: "标题、主题与导航",
    group: "设置",
    keywords: ["配置", "主题"],
    icon: <Icon name="settings" size={16} />,
  },
  {
    id: "delete",
    label: "清空回收站",
    description: "需要管理员权限",
    group: "设置",
    disabled: true,
    icon: <Icon name="trash" size={16} />,
  },
];

/** 命令面板：输入过滤、分组、方向键移动与 Ctrl+K 弹窗。 */
export function CommandDemo() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("未选择");

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setOpen(true)}>打开命令面板</Button>
        <Tag color={selected === "未选择" ? "default" : "success"}>{selected}</Tag>
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        输入时命中词会高亮，方向键移动的选中块会在条目间滑动。
      </p>

      <Command
        items={ITEMS}
        onSelect={(item) => setSelected(item.label)}
        footer={
          <>
            <span>↑↓ 移动 · Enter 选择 · Esc 关闭</span>
            <span>共 {ITEMS.length} 项</span>
          </>
        }
      />

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="全局搜索"
        description="搜索文章、页面与设置"
        items={ITEMS}
        onSelect={(item) => {
          setSelected(item.label);
          setOpen(false);
        }}
      />
    </div>
  );
}

import { Button, Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@heikeson/starui";

/** 气泡：点击展开，Esc / 点击外部 / 关闭按钮收起。 */
export function PopoverDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6 py-4">
      <Popover>
        <PopoverTrigger>下方气泡</PopoverTrigger>
        <PopoverContent className="flex flex-col gap-2">
          <span className="font-medium">订阅更新</span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            新文章发布时发邮件，不做其他推送。
          </p>
          <div className="flex justify-end gap-1">
            <PopoverClose>稍后</PopoverClose>
            <Button size="sm">订阅</Button>
          </div>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger>右侧 · 起始对齐</PopoverTrigger>
        <PopoverContent side="right" align="start">
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            side=right、align=start；内容绝对定位锚在触发器旁，不做碰撞计算。
          </p>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger>无动画</PopoverTrigger>
        <PopoverContent animated={false}>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            animated=false：展开与收起都不播动画，直接出现 / 消失。
          </p>
        </PopoverContent>
      </Popover>
    </div>
  );
}

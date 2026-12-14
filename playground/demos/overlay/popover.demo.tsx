import { Button, Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 气泡：点击展开，Esc / 点击外部 / 关闭按钮收起。 */
export function PopoverDemo() {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap items-center gap-6 py-4">
      <Popover>
        <PopoverTrigger>{t("下方气泡", "Bottom popover")}</PopoverTrigger>
        <PopoverContent className="flex flex-col gap-2">
          <span className="font-medium">{t("订阅更新", "Subscribe to updates")}</span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "新文章发布时发邮件，不做其他推送。",
              "Email me when new articles are published; no other notifications.",
            )}
          </p>
          <div className="flex justify-end gap-1">
            <PopoverClose>{t("稍后", "Later")}</PopoverClose>
            <Button size="sm">{t("订阅", "Subscribe")}</Button>
          </div>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger>{t("右侧 · 起始对齐", "Right · Start aligned")}</PopoverTrigger>
        <PopoverContent side="right" align="start">
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "side=right、align=start；内容绝对定位锚在触发器旁，贴边自动回推，箭头始终对准触发器中心。",
              "side=right, align=start; content is absolutely positioned next to the trigger, shifts back near viewport edges, and the arrow always points at the trigger center.",
            )}
          </p>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger>{t("无动画", "No animation")}</PopoverTrigger>
        <PopoverContent animated={false}>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "animated=false：展开与收起都不播动画，直接出现 / 消失。",
              "animated=false: no animation on open or close — it appears and disappears instantly.",
            )}
          </p>
        </PopoverContent>
      </Popover>

      <Popover trigger="hover" size="sm" arrow={false}>
        <PopoverTrigger>{t("hover 触发", "hover trigger")}</PopoverTrigger>
        <PopoverContent side="top" offset={14}>
          <p className="text-xs text-[var(--star-fg-2)]">
            {t("trigger=hover，offset=14，arrow=false。", "trigger=hover, offset=14, arrow=false.")}
          </p>
        </PopoverContent>
      </Popover>

      <Popover trigger="focus" size="sm">
        <PopoverTrigger>{t("focus 触发", "focus trigger")}</PopoverTrigger>
        <PopoverContent side="bottom" align="end">
          <p className="text-xs text-[var(--star-fg-2)]">
            {t("Tab 聚焦时出现，失焦收起。", "Appears on Tab focus, closes on blur.")}
          </p>
        </PopoverContent>
      </Popover>
    </div>
  );
}

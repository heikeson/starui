import { useState } from "react";
import { Button, FormSection, Input, Switch, Textarea } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 表单分段：plain / card 两种外观，标题右侧可放操作区。 */
export function FormSectionDemo() {
  const { t } = useI18n();
  const [animated, setAnimated] = useState(true);

  return (
    <div className="flex flex-col gap-5">
      <span className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
        <Switch checked={animated} onCheckedChange={setAnimated} aria-label={t("入场动画", "Entrance animation")} />
        {t("入场动画", "Entrance animation")} {animated ? t("开", "on") : t("关", "off")}
      </span>
      <FormSection
        title={t("基础信息", "Basic info")}
        description={t("用于列表、归档与搜索结果展示。", "Used in lists, archives and search results.")}
        extra={<Button size="sm" type="text">{t("恢复默认", "Restore defaults")}</Button>}
        animated={animated}
      >
        <label className="flex flex-col gap-1.5 text-xs text-[var(--star-fg-2)]">
          {t("标题", "Title")}
          <Input placeholder={t("例如：如何设计一个组件库", "e.g. How to design a component library")} />
        </label>
        <label className="flex flex-col gap-1.5 text-xs text-[var(--star-fg-2)]">
          {t("摘要", "Summary")}
          <Textarea placeholder={t("一两句话说明文章内容", "Describe the article in a sentence or two")} rows={3} />
        </label>
      </FormSection>

      <FormSection
        title={t("发布设置", "Publish settings")}
        description={t("只在保存后生效。", "Only takes effect after saving.")}
        variant="card"
        animated={animated}
      >
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--star-fg)]">{t("允许评论", "Allow comments")}</span>
          <Switch defaultChecked aria-label={t("允许评论", "Allow comments")} />
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--star-fg)]">{t("置顶推荐", "Pin to top")}</span>
          <Switch aria-label={t("置顶推荐", "Pin to top")} />
        </div>
      </FormSection>
    </div>
  );
}

import { Title } from "@heikeson/starui";
import { Badge } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 标题：小字 + 主标题 + 说明，可选底部细线；层级用 as 控制。 */
export function TitleDemo() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-6">
      <Title
        eyebrow={t("组件库", "Component Library")}
        title={t("标题区块", "Title block")}
        description={t(
          "三段结构，只做排版，不承载交互。",
          "Three-part structure for layout only, no interaction.",
        )}
        divider
      />
      <Title
        size="lg"
        as="h3"
        title={t("大号标题", "Large title")}
        description={t("用于页面或区块的开头。", "Use at the start of a page or section.")}
      />
      <Title size="sm" title={t("小号标题", "Small title")} />
      <Title
        align="center"
        weight="normal"
        title={t("居中标题", "Centered title")}
        description="align=center + weight=normal"
      />
      <Title
        align="right"
        title={t("右侧标题", "Right-aligned title")}
        extra={<Badge variant="primary">{t("extra 槽位", "extra slot")}</Badge>}
        description={t("extra 可放操作或状态。", "extra can hold actions or status.")}
      />
      <div className="w-64">
        <Title
          truncate
          title={t(
            "这是一段很长很长、需要单行截断的标题文本",
            "This is a very long title text that needs to be truncated in a single line",
          )}
          description={t(
            "truncate 同时作用于标题与说明。",
            "truncate applies to both title and description.",
          )}
        />
      </div>
    </div>
  );
}

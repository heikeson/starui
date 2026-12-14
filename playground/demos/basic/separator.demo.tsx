import { Separator } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 分隔线：水平与垂直两种方向。 */
export function SeparatorDemo() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-5 text-sm text-[var(--star-fg-2)]">
      <div className="flex flex-col gap-3">
        <span>{t("上部内容", "Top content")}</span>
        <Separator />
        <Separator variant="dashed" size="md" />
        <Separator label={t("带标签的分隔", "Labeled separator")} />
        <span>{t("下部内容（水平方向占满整行）", "Bottom content (spans the full width)")}</span>
      </div>

      <div className="flex h-14 items-center gap-4">
        <span>{t("左", "Left")}</span>
        <Separator orientation="vertical" />
        <span>{t("中", "Middle")}</span>
        <Separator orientation="vertical" />
        <span>{t("右", "Right")}</span>
        <span className="text-xs text-[var(--star-fg-3)]">
          {t("垂直方向撑满父级高度", "Vertical separator fills the parent height")}
        </span>
      </div>
    </div>
  );
}

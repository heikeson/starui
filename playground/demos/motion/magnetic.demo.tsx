import { Button, Magnetic } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 磁吸：按钮被指针「吸」过去，移出归位。 */
export function MagneticDemo() {
  const { t } = useI18n();

  return (
    <div className="flex flex-wrap items-center gap-6 py-6">
      <Magnetic>
        <Button>{t("默认 0.35", "Default 0.35")}</Button>
      </Magnetic>
      <Magnetic strength="strong">
        <Button variant="outline">{t("强磁吸 0.6", "Strong 0.6")}</Button>
      </Magnetic>
      <Magnetic strength="weak">
        <Button variant="ghost">{t("弱磁吸 0.15", "Weak 0.15")}</Button>
      </Magnetic>
      <Magnetic strength="medium">
        <Button variant="ghost">{t("medium 预设", "medium preset")}</Button>
      </Magnetic>
      <span className="text-xs text-[var(--star-fg-3)]">
        {t(
          "指针靠近时位移 = 偏移量 × strength，移出归位",
          "While the pointer is near, offset = distance × strength; returns to rest on leave",
        )}
      </span>
    </div>
  );
}

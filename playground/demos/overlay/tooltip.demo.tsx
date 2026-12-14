import { Button, Tooltip } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 提示气泡：悬停 / 聚焦出现，触摸按下也会显示并在松手后短暂保留。 */
export function TooltipDemo() {
  const { t } = useI18n();
  return (
    <div className="flex w-full flex-col gap-4 py-10">
      <div className="grid grid-cols-2 justify-items-center gap-4">
        <Tooltip
          content={t("悬停、Tab 聚焦或触摸按下时出现", "Appears on hover, Tab focus, or touch press")}
          side="right"
        >
          <Button variant="ghost">{t("右侧", "Right")}</Button>
        </Tooltip>
        <Tooltip content={t("左侧提示", "Left tooltip")} side="left">
          <Button variant="ghost">{t("左侧", "Left")}</Button>
        </Tooltip>
      </div>
      <div className="pg-demo-tooltip-grid">
        <Tooltip content={t("上方提示", "Top tooltip")} side="top">
          <Button variant="outline">{t("上方", "Top")}</Button>
        </Tooltip>
        <Tooltip content={t("下方提示", "Bottom tooltip")} side="bottom">
          <Button variant="outline">{t("下方", "Bottom")}</Button>
        </Tooltip>
        <Tooltip content={t("浅色气泡", "Light tooltip")} variant="light" arrow={false}>
          <Button variant="outline">{t("light / 无箭头", "light / no arrow")}</Button>
        </Tooltip>
        <Tooltip content={t("点击切换，再点关闭", "Click to toggle, click again to close")} trigger="click" maxWidth="10rem">
          <Button variant="ghost">{t("click 触发", "click trigger")}</Button>
        </Tooltip>
        <Tooltip content={t("聚焦时出现", "Appears on focus")} trigger="focus">
          <Button variant="ghost">{t("focus 触发", "focus trigger")}</Button>
        </Tooltip>
      </div>
    </div>
  );
}

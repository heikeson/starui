import { useState } from "react";
import { Rate, Switch } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 评分：悬停预览、点击落值；只读形态用于展示已有评分。 */
export function RateDemo() {
  const { t } = useI18n();
  const [score, setScore] = useState(3);
  const [bouncy, setBouncy] = useState(true);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--star-fg-2)]">
            {t("落点回弹 · animated", "Bounce on select · animated")}
          </span>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            <Switch checked={bouncy} onCheckedChange={setBouncy} />
            {String(bouncy)}
          </label>
        </div>
        <div className="flex items-center gap-3">
          <Rate value={score} onValueChange={setScore} animated={bouncy} label={t("可回弹评分", "Bouncy rating")} />
          <span className="text-sm tabular-nums text-[var(--star-fg-2)]">{score}.0</span>
        </div>
        <p className="text-xs text-[var(--star-fg-3)]">
          {t("默认 ", "By default ")}
          <code>animated=false</code>
          {t(
            "，点星只是平滑放大；打开后被点中的星星会放大到 1.28 再回落。",
            ", clicking a star only scales it smoothly; when enabled the selected star scales to 1.28 then bounces back.",
          )}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-[var(--star-fg-3)]">{t("只读", "Read-only")}</span>
        <Rate readOnly defaultValue={4} size="sm" label={t("平均评分", "Average rating")} />
      </div>
      <Rate readOnly defaultValue={5} size="lg" label={t("精选推荐", "Featured pick")} />
      <div className="flex items-center gap-3">
        <span className="text-xs text-[var(--star-fg-3)]">{t("半星 / 可清空", "Half star / Clearable")}</span>
        <Rate allowHalf clearable defaultValue={2.5} label={t("半星评分", "Half-star rating")} />
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-[var(--star-fg-3)]">{t("自定义字符", "Custom character")}</span>
        <Rate
          defaultValue={3}
          character={<span className="text-sm">♥</span>}
          label={t("爱心评分", "Heart rating")}
        />
      </div>
    </div>
  );
}

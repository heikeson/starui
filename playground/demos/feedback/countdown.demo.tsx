import { Countdown } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 倒计时：目标时间给 Date 或时间戳；到点停在 00:00 并触发一次 onEnd。 */
export function CountdownDemo() {
  const { t } = useI18n();
  const inOneHour = Date.now() + 60 * 60 * 1000;
  const inThreeDays = Date.now() + 3 * 24 * 60 * 60 * 1000;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-baseline gap-3">
        <span className="text-xl font-semibold">
          <Countdown to={inOneHour} />
        </span>
        <span className="text-xs text-[var(--star-fg-3)]">
          {t("限时优惠还剩", "Limited-time offer ends in")}
        </span>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-sm">
          <Countdown to={inThreeDays} />
        </span>
        <span className="text-xs text-[var(--star-fg-3)]">{t("含天数", "With days")}</span>
      </div>
      <div className="flex items-baseline gap-3">
        <Countdown to={inOneHour} format="HH:mm:ss" size="lg" />
        <span className="text-xs text-[var(--star-fg-3)]">format=HH:mm:ss · size=lg</span>
      </div>
      <div className="flex items-center gap-3">
        <Countdown to={inThreeDays} variant="blocks" size="sm" />
        <span className="text-xs text-[var(--star-fg-3)]">{t("blocks 版式", "blocks layout")}</span>
      </div>
    </div>
  );
}

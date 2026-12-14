import { Time } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 时间：relative / absolute / calendar 三档，live 自动刷新相对时间。 */
export function TimeDemo() {
  const { t } = useI18n();
  const now = Date.now();

  return (
    <div className="flex flex-col gap-4 text-sm">
      <div className="flex items-center justify-between gap-4 border-b border-[var(--star-border)] pb-2">
        <span className="text-[var(--star-fg-3)]">relative</span>
        <Time value={now - 1000 * 60 * 3} />
      </div>
      <div className="flex items-center justify-between gap-4 border-b border-[var(--star-border)] pb-2">
        <span className="text-[var(--star-fg-3)]">absolute</span>
        <Time value={now} format="absolute" />
      </div>
      <div className="flex items-center justify-between gap-4 border-b border-[var(--star-border)] pb-2">
        <span className="text-[var(--star-fg-3)]">calendar</span>
        <Time value={now} format="calendar" />
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-[var(--star-fg-3)]">live / 1s</span>
        <Time value={now - 5000} live interval={1} />
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        {t(
          "悬浮可看完整绝对时间；title=false 可关闭。",
          "Hover to see the full absolute time; set title=false to disable.",
        )}
      </p>
    </div>
  );
}

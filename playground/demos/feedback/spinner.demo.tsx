import { Spinner } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 转圈：3 种尺寸，及行内加载文案。 */
export function SpinnerDemo() {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-5 text-[var(--star-fg-2)]">
        <Spinner size="sm" tone="primary" label={t("小号加载中", "Loading (small)")} />
        <Spinner size="md" tone="muted" label={t("中号加载中", "Loading (medium)")} />
        <Spinner size="lg" label={t("大号加载中", "Loading (large)")} />
        <Spinner size="md" tone="primary" label={t("正在同步", "Syncing")} showLabel />
        <span className="text-xs text-[var(--star-fg-3)]">sm / md / lg × current / primary / muted</span>
      </div>

      <p className="flex items-center gap-2 text-sm text-[var(--star-fg-2)]">
        <Spinner size="sm" label={t("加载组件清单", "Loading component list")} />
        {t("正在载入组件清单…", "Loading component list…")}
      </p>
    </div>
  );
}

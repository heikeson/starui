import { useState } from "react";
import { Switch } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 开关：受控、非受控、小号与禁用。 */
export function SwitchDemo() {
  const { t } = useI18n();
  const [checked, setChecked] = useState(true);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="text-[var(--star-fg)]">{t("启用双因素验证", "Enable two-factor authentication")}</span>
        <Switch
          checked={checked}
          onCheckedChange={setChecked}
          aria-label={t("启用双因素验证", "Enable two-factor authentication")}
        />
      </div>

      <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--star-fg-2)]">
        <span className="flex items-center gap-2">
          <Switch size="sm" defaultChecked aria-label={t("通知小号", "Notify small")} />
          {t("小号", "Small")}
        </span>
        <span className="flex items-center gap-2">
          <Switch defaultChecked aria-label={t("通知中号", "Notify medium")} />
          {t("中号", "Medium")}
        </span>
        <span className="flex items-center gap-2">
          <Switch size="large" defaultChecked aria-label={t("通知大号", "Notify large")} />
          {t("大号", "Large")}
        </span>
        <span className="flex items-center gap-2">
          <Switch
            defaultChecked
            checkedChildren={t("开", "On")}
            unCheckedChildren={t("关", "Off")}
            aria-label={t("带文案", "With text")}
          />
          {t("轨道文案", "Track text")}
        </span>
        <span className="flex items-center gap-2">
          <Switch loading aria-label={t("加载中", "Loading")} />
          {t("加载中", "Loading")}
        </span>
        <span className="flex items-center gap-2 opacity-60">
          <Switch disabled aria-label={t("禁用示例", "Disabled example")} />
          {t("禁用", "Disabled")}
        </span>
      </div>

      <p className="text-xs text-[var(--star-fg-3)]">
        {t("受控值：", "Controlled value: ")}
        {checked ? t("开", "On") : t("关", "Off")} · role=&quot;switch&quot;
        {t("，空格与回车均可切换", ", Space and Enter both toggle")}
      </p>
    </div>
  );
}

import { useState } from "react";
import { Checkbox } from "@heikeson/starui";
import { useI18n } from "../../i18n";

const TAGS = [
  { id: "essay", zh: "随笔", en: "Essays" },
  { id: "tech", zh: "技术", en: "Tech" },
  { id: "reading", zh: "读书", en: "Reading" },
];

/** 复选框：受控列表带全选与半选。 */
export function CheckboxDemo() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<string[]>(["tech"]);
  const allChecked = selected.length === TAGS.length;
  const partial = selected.length > 0 && !allChecked;

  function toggle(tag: string) {
    setSelected((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="inline-flex items-center gap-2 text-sm text-[var(--star-fg)]">
          <Checkbox
            aria-label={t("全选标签", "Select all tags")}
            checked={allChecked}
            indeterminate={partial}
            onChange={() => setSelected(allChecked ? [] : TAGS.map((tag) => tag.id))}
          />
          {t("全选标签", "Select all tags")}
        </span>
        <div className="flex flex-col gap-1.5 pl-6">
          {TAGS.map((tag) => {
            const label = t(tag.zh, tag.en);
            return (
              <span key={tag.id} className="inline-flex items-center gap-2 text-sm text-[var(--star-fg-2)]">
                <Checkbox
                  aria-label={label}
                  checked={selected.includes(tag.id)}
                  onChange={() => toggle(tag.id)}
                />
                {label}
              </span>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--star-fg-2)]">
        <Checkbox size="sm" aria-label={t("小号", "Small")} />
        <Checkbox
          aria-label={t("带说明", "With description")}
          description={t("description 槽位会排在控件右侧。", "The description slot sits to the right of the control.")}
        />
        <Checkbox
          defaultChecked
          aria-label={t("已选说明", "Checked with description")}
          description={t("已勾选的说明文案。", "Description text for a checked box.")}
        />
        <span className="inline-flex items-center gap-2 opacity-60">
          <Checkbox disabled aria-label={t("禁用", "Disabled")} />
          {t("禁用", "Disabled")}
        </span>
        <span className="inline-flex items-center gap-2">
          <Checkbox invalid aria-label={t("校验失败", "Invalid")} />
          {t("校验失败", "Invalid")}
        </span>
        <span className="text-xs text-[var(--star-fg-3)]">
          {t(`已选 ${selected.length} 项`, `${selected.length} selected`)}
        </span>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Radio, RadioGroup } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 单选组：原生 radio 承载语义，视觉圆点自行绘制；可选横排。 */
export function RadioGroupDemo() {
  const { t } = useI18n();
  const [plan, setPlan] = useState("team");

  return (
    <div className="flex flex-col gap-5">
      <RadioGroup value={plan} onValueChange={setPlan} name="plan">
        <Radio value="free" label={t("免费版 · 1 个项目", "Free · 1 project")} />
        <Radio value="team" label={t("团队版 · 10 个项目", "Team · 10 projects")} />
        <Radio value="enterprise" label={t("企业版 · 不限", "Enterprise · Unlimited")} />
        <Radio value="legacy" label={t("已下架（禁用）", "Retired (disabled)")} disabled />
      </RadioGroup>

      <RadioGroup defaultValue="a" orientation="horizontal" name="layout">
        <Radio value="a" label={t("列表", "List")} />
        <Radio value="b" label={t("网格", "Grid")} />
      </RadioGroup>

      <RadioGroup defaultValue="team" name="size" size="sm">
        <Radio value="free" label={t("小号 · 免费版", "Small · Free")} />
        <Radio value="team" label={t("小号 · 团队版", "Small · Team")} />
      </RadioGroup>

      <RadioGroup defaultValue="team" name="card" variant="card">
        <Radio
          value="free"
          label={t("免费版", "Free")}
          description={t("1 个项目，社区支持", "1 project, community support")}
        />
        <Radio
          value="team"
          label={t("团队版", "Team")}
          description={t("10 个项目，优先支持", "10 projects, priority support")}
        />
      </RadioGroup>

      <RadioGroup defaultValue="free" name="disabled" disabled>
        <Radio value="free" label={t("整组禁用", "Group disabled")} />
        <Radio value="team" label={t("不可选择", "Unselectable")} />
      </RadioGroup>

      <p className="text-xs text-[var(--star-fg-3)]">
        {t("当前选择：", "Current selection: ")}
        {plan}
      </p>
    </div>
  );
}

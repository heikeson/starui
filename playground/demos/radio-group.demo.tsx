import { useState } from "react";
import { Radio, RadioGroup } from "@heikeson/starui";

/** 单选组：原生 radio 承载语义，视觉圆点自行绘制；可选横排。 */
export function RadioGroupDemo() {
  const [plan, setPlan] = useState("team");

  return (
    <div className="flex flex-col gap-5">
      <RadioGroup value={plan} onValueChange={setPlan} name="plan">
        <Radio value="free" label="免费版 · 1 个项目" />
        <Radio value="team" label="团队版 · 10 个项目" />
        <Radio value="enterprise" label="企业版 · 不限" />
        <Radio value="legacy" label="已下架（禁用）" disabled />
      </RadioGroup>

      <RadioGroup defaultValue="a" orientation="horizontal" name="layout">
        <Radio value="a" label="列表" />
        <Radio value="b" label="网格" />
      </RadioGroup>

      <p className="text-xs text-[var(--star-fg-3)]">当前选择：{plan}</p>
    </div>
  );
}

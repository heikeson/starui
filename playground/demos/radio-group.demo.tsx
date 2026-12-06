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

      <RadioGroup defaultValue="team" name="size" size="sm">
        <Radio value="free" label="小号 · 免费版" />
        <Radio value="team" label="小号 · 团队版" />
      </RadioGroup>

      <RadioGroup defaultValue="team" name="card" variant="card">
        <Radio value="free" label="免费版" description="1 个项目，社区支持" />
        <Radio value="team" label="团队版" description="10 个项目，优先支持" />
      </RadioGroup>

      <RadioGroup defaultValue="free" name="disabled" disabled>
        <Radio value="free" label="整组禁用" />
        <Radio value="team" label="不可选择" />
      </RadioGroup>

      <p className="text-xs text-[var(--star-fg-3)]">当前选择：{plan}</p>
    </div>
  );
}

import { useState } from "react";
import { Switch } from "@heikeson/starui";

/** 开关：受控、非受控、小号与禁用。 */
export function SwitchDemo() {
  const [checked, setChecked] = useState(true);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="text-[var(--star-fg)]">启用双因素验证</span>
        <Switch checked={checked} onCheckedChange={setChecked} aria-label="启用双因素验证" />
      </div>

      <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--star-fg-2)]">
        <span className="flex items-center gap-2">
          <Switch size="sm" defaultChecked aria-label="通知小号" />
          小号
        </span>
        <span className="flex items-center gap-2">
          <Switch defaultChecked aria-label="通知中号" />
          中号
        </span>
        <span className="flex items-center gap-2">
          <Switch size="large" defaultChecked aria-label="通知大号" />
          大号
        </span>
        <span className="flex items-center gap-2">
          <Switch
            defaultChecked
            checkedChildren="开"
            unCheckedChildren="关"
            aria-label="带文案"
          />
          轨道文案
        </span>
        <span className="flex items-center gap-2">
          <Switch loading aria-label="加载中" />
          加载中
        </span>
        <span className="flex items-center gap-2 opacity-60">
          <Switch disabled aria-label="禁用示例" />
          禁用
        </span>
      </div>

      <p className="text-xs text-[var(--star-fg-3)]">
        受控值：{checked ? "开" : "关"} · role=&quot;switch&quot;，空格与回车均可切换
      </p>
    </div>
  );
}

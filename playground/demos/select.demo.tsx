import { useState } from "react";
import { Select } from "@heikeson/starui";

const OPTIONS = [
  { value: "main", label: "main · 主分支" },
  { value: "dev", label: "dev · 联调" },
  { value: "release", label: "release · 预发布" },
  { value: "legacy", label: "legacy · 已归档", disabled: true },
];

/** 选择器：方向键 / Enter / Esc 都能用，点外部收起。 */
export function SelectDemo() {
  const [branch, setBranch] = useState("main");
  const [branches, setBranches] = useState<string[]>(["main", "dev"]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <Select options={OPTIONS} value={branch} onValueChange={setBranch} label="分支" />
        <Select options={OPTIONS} size="sm" placeholder="小号 · 未选择" label="分支（小号）" />
        <Select options={OPTIONS} size="lg" searchable clearable label="大号 · 可搜索" />
        <Select options={OPTIONS} status="warning" placeholder="警告状态" label="警告选择" />
        <p className="text-xs text-[var(--star-fg-3)]">当前：{branch}</p>
      </div>

      <Select
        multiple
        searchable
        clearable
        options={OPTIONS}
        value={branches}
        onValueChange={setBranches}
        label="多选分支"
      />
      <p className="text-xs text-[var(--star-fg-3)]">多选：{branches.join("、") || "未选择"}</p>
    </div>
  );
}

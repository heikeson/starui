import { useState } from "react";
import { Select } from "@heikeson/starui";

const OPTIONS = [
  { value: "main", label: "main · 主分支" },
  { value: "dev", label: "dev · 联调" },
  { value: "release", label: "release · 预发布" },
  { value: "legacy", label: "legacy · 已归档", disabled: true },
];

/** 选择器：内联 / portal 两种弹出方式，方向键、搜索与点外关闭。 */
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
        <Select
          popup="portal"
          searchable
          clearable
          options={OPTIONS}
          label="Portal · 自动上翻"
          placeholder="靠近底部时自动向上"
        />
        <Select
          popup="portal"
          placement="top"
          options={OPTIONS}
          label="Portal · 固定向上"
          placeholder="固定向上弹出"
        />
        <p className="text-xs text-[var(--star-fg-3)]">当前：{branch}</p>
      </div>

      <p className="max-w-2xl text-xs leading-relaxed text-[var(--star-fg-3)]">
        <code className="rounded bg-[var(--star-surface-2)] px-1 py-0.5 font-mono">
          popup=&quot;portal&quot;
        </code>{" "}
        把面板挂到 body，并用 fixed 定位避开滚动容器裁切；
        <code className="ml-1 rounded bg-[var(--star-surface-2)] px-1 py-0.5 font-mono">
          placement=&quot;auto&quot;
        </code>{" "}
        会在下方空间不足时自动上翻。
      </p>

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

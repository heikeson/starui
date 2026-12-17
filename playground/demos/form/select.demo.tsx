import { useState } from "react";
import { Select } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 选择器：内联 / portal 两种弹出方式，方向键、搜索与点外关闭。 */
export function SelectDemo() {
  const { t } = useI18n();
  const [branch, setBranch] = useState("main");
  const [branches, setBranches] = useState<string[]>(["main", "dev"]);
  const options = [
    { value: "main", label: t("main · 主分支", "main · Main branch") },
    { value: "dev", label: t("dev · 联调", "dev · Integration") },
    { value: "release", label: t("release · 预发布", "release · Staging") },
    { value: "legacy", label: t("legacy · 已归档", "legacy · Archived"), disabled: true },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <Select className="w-48" options={options} value={branch} onValueChange={setBranch} label={t("分支", "Branch")} />
        <Select className="w-40" options={options} size="sm" placeholder={t("小号 · 未选择", "Small · None selected")} label={t("分支（小号）", "Branch (small)")} />
        <Select className="w-56" options={options} size="lg" searchable clearable label={t("大号 · 可搜索", "Large · Searchable")} />
        <Select className="w-48" options={options} status="warning" placeholder={t("警告状态", "Warning status")} label={t("警告选择", "Warning select")} />
        <Select
          className="w-56"
          popup="portal"
          searchable
          clearable
          options={options}
          label={t("Portal · 自动上翻", "Portal · Auto flip")}
          placeholder={t("靠近底部时自动向上", "Flips up near the bottom")}
        />
        <Select
          className="w-48"
          popup="portal"
          placement="top"
          options={options}
          label={t("Portal · 固定向上", "Portal · Always up")}
          placeholder={t("固定向上弹出", "Always opens upward")}
        />
        <p className="text-xs text-[var(--star-fg-3)]">
          {t("当前：", "Current: ")}
          {branch}
        </p>
      </div>

      <p className="max-w-2xl text-xs leading-relaxed text-[var(--star-fg-3)]">
        <code className="rounded bg-[var(--star-surface-2)] px-1 py-0.5 font-mono">
          popup=&quot;portal&quot;
        </code>{" "}
        {t("把面板挂到 body，并用 fixed 定位避开滚动容器裁切；", "mounts the panel on body and uses fixed positioning to avoid scroll container clipping;")}{" "}
        <code className="ml-1 rounded bg-[var(--star-surface-2)] px-1 py-0.5 font-mono">
          placement=&quot;auto&quot;
        </code>{" "}
        {t("会在下方空间不足时自动上翻。", "automatically flips up when there is not enough space below.")}
      </p>

      <Select
        className="max-w-xl"
        multiple
        searchable
        clearable
        options={options}
        value={branches}
        onValueChange={setBranches}
        label={t("多选分支", "Multiple branches")}
      />
      <p className="text-xs text-[var(--star-fg-3)]">
        {t("多选：", "Multiple: ")}
        {branches.join(t("、", ", ")) || t("未选择", "Not selected")}
      </p>
    </div>
  );
}

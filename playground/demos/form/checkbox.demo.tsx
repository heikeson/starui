import { useState } from "react";
import { Checkbox } from "@heikeson/starui";

const TAGS = ["随笔", "技术", "读书"];

/** 复选框：受控列表带全选与半选。 */
export function CheckboxDemo() {
  const [selected, setSelected] = useState<string[]>(["技术"]);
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
            aria-label="全选标签"
            checked={allChecked}
            indeterminate={partial}
            onChange={() => setSelected(allChecked ? [] : TAGS)}
          />
          全选标签
        </span>
        <div className="flex flex-col gap-1.5 pl-6">
          {TAGS.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-2 text-sm text-[var(--star-fg-2)]">
              <Checkbox
                aria-label={tag}
                checked={selected.includes(tag)}
                onChange={() => toggle(tag)}
              />
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--star-fg-2)]">
        <Checkbox size="sm" aria-label="小号" />
        <Checkbox
          aria-label="带说明"
          description="description 槽位会排在控件右侧。"
        />
        <Checkbox defaultChecked aria-label="已选说明" description="已勾选的说明文案。" />
        <span className="inline-flex items-center gap-2 opacity-60">
          <Checkbox disabled aria-label="禁用" />
          禁用
        </span>
        <span className="inline-flex items-center gap-2">
          <Checkbox invalid aria-label="校验失败" />
          校验失败
        </span>
        <span className="text-xs text-[var(--star-fg-3)]">已选 {selected.length} 项</span>
      </div>
    </div>
  );
}

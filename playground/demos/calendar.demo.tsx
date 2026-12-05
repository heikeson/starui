import { useState } from "react";
import { Calendar } from "@heikeson/starui";

/** 日历：周一起始、固定 42 格，切月不跳高度；今天是描边、选中是实心。 */
export function CalendarDemo() {
  const [picked, setPicked] = useState<Date | undefined>();

  return (
    <div className="flex flex-wrap items-start gap-4">
      <Calendar onSelect={setPicked} />
      <div className="flex flex-col gap-2 text-xs text-[var(--star-fg-2)]">
        <p>选中：{picked ? picked.toLocaleDateString("zh-CN") : "未选择"}</p>
        <p className="max-w-52 leading-relaxed text-[var(--star-fg-3)]">
          点击日期回写值；`month` 传值即为受控月份，点箭头不会自己翻页。
        </p>
      </div>
    </div>
  );
}

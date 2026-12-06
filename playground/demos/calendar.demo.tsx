import { useState } from "react";
import { Calendar } from "@heikeson/starui";

/** 日历：周一起始、固定 42 格，切月不跳高度；今天是描边、选中是实心。 */
export function CalendarDemo() {
  const [picked, setPicked] = useState<Date | undefined>();
  const today = new Date();
  const key = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const eventDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2);

  return (
    <div className="flex flex-wrap items-start gap-4">
      <Calendar
        onSelect={setPicked}
        disabledDate={(date) => date.getDay() === 0}
        events={{
          [key(today)]: ["发布 0.5.0"],
          [key(eventDay)]: ["设计评审", "组件验收"],
        }}
      />
      <Calendar mode="year" />
      <div className="flex flex-col gap-2 text-xs text-[var(--star-fg-2)]">
        <p>选中：{picked ? picked.toLocaleDateString("zh-CN") : "未选择"}</p>
        <p className="max-w-52 leading-relaxed text-[var(--star-fg-3)]">
          周日禁用；事件条按 YYYY-MM-DD 挂载；右侧是 mode=year 的年份视图。
        </p>
      </div>
    </div>
  );
}

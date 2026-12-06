import { useState } from "react";
import { TimePicker } from "@heikeson/starui";

/** 时间选择：时 / 分 / 秒三列，step 控制分钟粒度，3 档尺寸。 */
export function TimePickerDemo() {
  const [time, setTime] = useState("09:30");
  const [precise, setPrecise] = useState("18:45:20");

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <TimePicker size="small" defaultValue="08:00" label="小号时间" />
        <TimePicker value={time} onValueChange={setTime} label="中号时间" />
        <TimePicker size="large" defaultValue="21:15" label="大号时间" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <TimePicker
          format="HH:mm:ss"
          value={precise}
          onValueChange={setPrecise}
          infiniteScroll
          label="精确到秒 · 无限滚动"
        />
        <TimePicker step={15} defaultValue="10:15" label="15 分钟步长" />
        <TimePicker step={30} clearable={false} defaultValue="12:30" label="不可清空" />
        <TimePicker disabled placeholder="禁用" />
      </div>

      <p className="text-xs text-[var(--star-fg-3)]">
        当前值：{time} / {precise}；带「无限滚动」的列滚到首尾会无缝续到另一端。
      </p>
    </div>
  );
}

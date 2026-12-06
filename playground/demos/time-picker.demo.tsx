import { useState } from "react";
import { Switch, TimePicker } from "@heikeson/starui";

/** 时间选择：时 / 分 / 秒三列，step 控制分钟粒度，3 档尺寸。 */
export function TimePickerDemo() {
  const [time, setTime] = useState("09:30");
  const [precise, setPrecise] = useState("18:45:20");
  const [loop, setLoop] = useState(true);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <TimePicker size="small" defaultValue="08:00" label="小号时间" />
        <TimePicker value={time} onValueChange={setTime} label="中号时间" />
        <TimePicker size="large" defaultValue="21:15" label="大号时间" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <TimePicker step={15} defaultValue="10:15" label="15 分钟步长" />
        <TimePicker step={30} clearable={false} defaultValue="12:30" label="不可清空" />
        <TimePicker disabled placeholder="禁用" />
      </div>

      <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-[var(--star-fg)]">时间列无限滚动</p>
            <p className="mt-0.5 text-xs text-[var(--star-fg-3)]">
              开关实时切换；开启后 23 → 00、59 → 00 无缝续到另一端。
            </p>
          </div>
          <Switch
            checked={loop}
            onCheckedChange={setLoop}
            checkedChildren="开"
            unCheckedChildren="关"
            aria-label="时间列无限滚动"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <TimePicker
            format="HH:mm:ss"
            value={precise}
            onValueChange={setPrecise}
            infiniteScroll={loop}
            label={loop ? "无限滚动时间" : "默认边界时间"}
          />
          <span
            aria-live="polite"
            className="text-xs text-[var(--star-fg-3)]"
          >
            {loop ? "已开启：三列循环" : "已关闭：滚到 00 / 23 / 59 停住"}
          </span>
        </div>
      </div>

      <p className="text-xs text-[var(--star-fg-3)]">
        当前值：{time} / {precise}
      </p>
    </div>
  );
}

import { useState } from "react";
import { DateTimePicker, Switch } from "@heikeson/starui";

const INITIAL = new Date(2026, 11, 6, 9, 30);

/** 日期时间：单面板同时选日期与时间，支持秒、步长、禁用与清空。 */
export function DateTimePickerDemo() {
  const [value, setValue] = useState<Date | undefined>(INITIAL);
  const [precise, setPrecise] = useState<Date | undefined>(
    new Date(2026, 11, 12, 18, 45, 20),
  );
  const [loop, setLoop] = useState(true);

  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <DateTimePicker size="small" defaultValue={INITIAL} label="小号日期时间" />
        <DateTimePicker value={value} onValueChange={setValue} label="中号日期时间" />
        <DateTimePicker size="large" defaultValue={INITIAL} label="大号日期时间" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <DateTimePicker
          format="YYYY-MM-DD HH:mm:ss"
          value={precise}
          onValueChange={setPrecise}
          minuteStep={5}
          infiniteScroll={loop}
          label={loop ? "精确到秒 · 无限滚动" : "精确到秒 · 边界停住"}
        />
        <DateTimePicker
          defaultValue={INITIAL}
          minuteStep={15}
          disabledDate={(date) => date.getDay() === 0 || date.getDay() === 6}
          label="仅工作日"
          placeholder="仅工作日"
        />
        <DateTimePicker disabled placeholder="禁用" label="禁用日期时间" />
      </div>

      <div className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 text-xs text-[var(--star-fg-2)] shadow-[var(--star-shadow-card)]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-[var(--star-fg)]">时间列无限滚动</p>
            <p className="mt-0.5 text-[var(--star-fg-3)]">
              开关实时切换，查看时间列在边界停住或无缝循环。
            </p>
          </div>
          <Switch
            checked={loop}
            onCheckedChange={setLoop}
            checkedChildren="开"
            unCheckedChildren="关"
            aria-label="日期时间无限滚动"
          />
        </div>
        <p>
          当前值：
          <span className="ml-1 font-mono text-[var(--star-fg)]">
            {value ? value.toLocaleString("zh-CN", { hour12: false }) : "未选择"}
          </span>
        </p>
        <p className="mt-1.5 text-[var(--star-fg-3)]">
          右侧「精确到秒」使用 `HH:mm:ss` 格式，分钟列为 5 分钟步长；当前无限滚动
          <span className="mx-1 font-medium text-[var(--star-fg)]">{loop ? "已开启" : "已关闭"}</span>
          ，禁用日会同时阻止日期与确认。
        </p>
      </div>
    </div>
  );
}

import { useState } from "react";
import { DatePicker } from "@heikeson/starui";

/** 日期选择：date / month / year / range 四模式，3 档尺寸、禁用日与 footer 槽位。 */
export function DatePickerDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [range, setRange] = useState<[Date, Date] | undefined>([
    new Date(),
    new Date(Date.now() + 1000 * 60 * 60 * 24 * 4),
  ]);

  function pickDate(value: Date | [Date, Date] | undefined) {
    setDate(Array.isArray(value) ? value[0] : value);
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <DatePicker size="small" value={date} onValueChange={pickDate} label="小号日期" />
        <DatePicker value={date} onValueChange={pickDate} label="中号日期" />
        <DatePicker size="large" value={date} onValueChange={pickDate} label="大号日期" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <DatePicker mode="month" placeholder="选择月份" />
        <DatePicker mode="year" placeholder="选择年份" />
        <DatePicker
          mode="range"
          value={range}
          onValueChange={(value) => setRange(Array.isArray(value) ? value : undefined)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <DatePicker
          placeholder="仅工作日"
          disabledDate={(value) => value.getDay() === 0 || value.getDay() === 6}
        />
        <DatePicker disabled placeholder="禁用" />
        <DatePicker
          placeholder="自定义 footer"
          footer={<span className="text-xs text-[var(--star-fg-3)]">选择后立即回写</span>}
        />
      </div>
    </div>
  );
}

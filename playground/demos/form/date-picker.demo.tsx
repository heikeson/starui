import { useState } from "react";
import { DatePicker } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 日期选择：date / month / year / range 四模式，3 档尺寸、禁用日与 footer 槽位。 */
export function DatePickerDemo() {
  const { t } = useI18n();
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
        <DatePicker className="w-44" size="small" value={date} onValueChange={pickDate} label={t("小号日期", "Small date")} />
        <DatePicker className="w-52" value={date} onValueChange={pickDate} label={t("中号日期", "Medium date")} />
        <DatePicker className="w-56" size="large" value={date} onValueChange={pickDate} label={t("大号日期", "Large date")} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <DatePicker className="w-44" mode="month" placeholder={t("选择月份", "Select month")} />
        <DatePicker className="w-44" mode="year" placeholder={t("选择年份", "Select year")} />
        <DatePicker
          className="w-64"
          mode="range"
          value={range}
          onValueChange={(value) => setRange(Array.isArray(value) ? value : undefined)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <DatePicker
          className="w-48"
          placeholder={t("仅工作日", "Weekdays only")}
          disabledDate={(value) => value.getDay() === 0 || value.getDay() === 6}
        />
        <DatePicker className="w-40" disabled placeholder={t("禁用", "Disabled")} />
        <DatePicker
          className="w-56"
          placeholder={t("自定义 footer", "Custom footer")}
          footer={
            <span className="text-xs text-[var(--star-fg-3)]">
              {t("选择后立即回写", "Written back immediately on select")}
            </span>
          }
        />
      </div>
    </div>
  );
}

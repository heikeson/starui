import { useState } from "react";
import { DateTimePicker, Switch } from "@heikeson/starui";
import { useI18n } from "../../i18n";

const INITIAL = new Date(2026, 11, 6, 9, 30);

/** 日期时间：单面板同时选日期与时间，支持秒、步长、禁用与清空。 */
export function DateTimePickerDemo() {
  const { t, isEn } = useI18n();
  const [value, setValue] = useState<Date | undefined>(INITIAL);
  const [precise, setPrecise] = useState<Date | undefined>(
    new Date(2026, 11, 12, 18, 45, 20),
  );
  const [loop, setLoop] = useState(true);

  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <DateTimePicker className="w-44" size="small" defaultValue={INITIAL} label={t("小号日期时间", "Small date time")} />
        <DateTimePicker className="w-48" value={value} onValueChange={setValue} label={t("中号日期时间", "Medium date time")} />
        <DateTimePicker className="w-52" size="large" defaultValue={INITIAL} label={t("大号日期时间", "Large date time")} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <DateTimePicker
          className="w-60"
          format="YYYY-MM-DD HH:mm:ss"
          value={precise}
          onValueChange={setPrecise}
          minuteStep={5}
          infiniteScroll={loop}
          label={loop ? t("精确到秒 · 无限滚动", "Precise to seconds · Infinite scroll") : t("精确到秒 · 边界停住", "Precise to seconds · Stops at bounds")}
        />
        <DateTimePicker
          className="w-48"
          defaultValue={INITIAL}
          minuteStep={15}
          disabledDate={(date) => date.getDay() === 0 || date.getDay() === 6}
          label={t("仅工作日", "Weekdays only")}
          placeholder={t("仅工作日", "Weekdays only")}
        />
        <DateTimePicker
          className="w-40"
          disabled
          placeholder={t("禁用", "Disabled")}
          label={t("禁用日期时间", "Disabled date time")}
        />
      </div>

      <div className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 text-xs text-[var(--star-fg-2)] shadow-[var(--star-shadow-card)]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-[var(--star-fg)]">{t("时间列无限滚动", "Infinite scroll for time columns")}</p>
            <p className="mt-0.5 text-[var(--star-fg-3)]">
              {t("开关实时切换，查看时间列在边界停住或无缝循环。", "Toggle live to see time columns stop at bounds or loop seamlessly.")}
            </p>
          </div>
          <Switch
            checked={loop}
            onCheckedChange={setLoop}
            checkedChildren={t("开", "On")}
            unCheckedChildren={t("关", "Off")}
            aria-label={t("日期时间无限滚动", "Date time infinite scroll")}
          />
        </div>
        <p>
          {t("当前值：", "Current value:")}
          <span className="ml-1 font-mono text-[var(--star-fg)]">
            {value
              ? value.toLocaleString(isEn ? "en-US" : "zh-CN", { hour12: false })
              : t("未选择", "Not selected")}
          </span>
        </p>
        <p className="mt-1.5 text-[var(--star-fg-3)]">
          {t(
            "右侧「精确到秒」使用 `HH:mm:ss` 格式，分钟列为 5 分钟步长；当前无限滚动",
            "The \"to the second\" picker on the right uses the `HH:mm:ss` format with a 5-minute step for minutes; infinite scroll is currently",
          )}
          <span className="mx-1 font-medium text-[var(--star-fg)]">{loop ? t("已开启", "on") : t("已关闭", "off")}</span>
          {t("，禁用日会同时阻止日期与确认。", ", and disabled dates block both date selection and confirm.")}
        </p>
      </div>
    </div>
  );
}

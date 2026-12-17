import { useState } from "react";
import { Switch, TimePicker } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 时间选择：时 / 分 / 秒三列，step 控制分钟粒度，3 档尺寸。 */
export function TimePickerDemo() {
  const { t } = useI18n();
  const [time, setTime] = useState("09:30");
  const [precise, setPrecise] = useState("18:45:20");
  const [loop, setLoop] = useState(true);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <TimePicker className="w-36" size="small" defaultValue="08:00" label={t("小号时间", "Small time")} />
        <TimePicker className="w-40" value={time} onValueChange={setTime} label={t("中号时间", "Medium time")} />
        <TimePicker className="w-44" size="large" defaultValue="21:15" label={t("大号时间", "Large time")} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <TimePicker className="w-40" step={15} defaultValue="10:15" label={t("15 分钟步长", "15-minute step")} />
        <TimePicker className="w-40" step={30} clearable={false} defaultValue="12:30" label={t("不可清空", "Not clearable")} />
        <TimePicker className="w-36" disabled placeholder={t("禁用", "Disabled")} />
      </div>

      <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-[var(--star-fg)]">{t("时间列无限滚动", "Infinite scroll for time columns")}</p>
            <p className="mt-0.5 text-xs text-[var(--star-fg-3)]">
              {t(
                "开关实时切换；开启后 23 → 00、59 → 00 无缝续到另一端。",
                "Toggle live; when enabled, 23 → 00 and 59 → 00 continue seamlessly to the other end.",
              )}
            </p>
          </div>
          <Switch
            checked={loop}
            onCheckedChange={setLoop}
            checkedChildren={t("开", "On")}
            unCheckedChildren={t("关", "Off")}
            aria-label={t("时间列无限滚动", "Time column infinite scroll")}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <TimePicker
            className="w-48"
            format="HH:mm:ss"
            value={precise}
            onValueChange={setPrecise}
            infiniteScroll={loop}
            label={loop ? t("无限滚动时间", "Infinite scroll time") : t("默认边界时间", "Bounded time")}
          />
          <span
            aria-live="polite"
            className="text-xs text-[var(--star-fg-3)]"
          >
            {loop
              ? t("已开启：三列循环", "Enabled: all three columns loop")
              : t("已关闭：滚到 00 / 23 / 59 停住", "Disabled: stops at 00 / 23 / 59")}
          </span>
        </div>
      </div>

      <p className="text-xs text-[var(--star-fg-3)]">
        {t("当前值：", "Current value: ")}
        {time} / {precise}
      </p>
    </div>
  );
}

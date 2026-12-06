import { useState } from "react";
import { Calendar, Switch } from "@heikeson/starui";

const WEEKDAY = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

function keyOf(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}

/** 日历：方向动画、圆形选中、今天描边、事件点与键盘导航。 */
export function CalendarDemo() {
  const today = new Date();
  const selectedDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const [picked, setPicked] = useState<Date>(selectedDay);
  const [disableSunday, setDisableSunday] = useState(false);
  const review = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2);
  const launch = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5);
  const events = {
    [keyOf(selectedDay)]: ["发布 0.5.0"],
    [keyOf(review)]: ["设计评审", "组件验收"],
    [keyOf(launch)]: ["灰度发布"],
  };

  return (
    <div className="flex w-full max-w-4xl flex-wrap items-start justify-center gap-5">
      <Calendar
        value={picked}
        onSelect={setPicked}
        disabledDate={disableSunday ? (date) => date.getDay() === 0 : undefined}
        events={events}
      />
      <Calendar mode="year" value={picked} onSelect={setPicked} />

      <aside className="min-w-48 flex-1 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          Selected
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-[var(--star-fg)]">
          {String(picked.getDate()).padStart(2, "0")}
        </p>
        <p className="mt-1 text-xs text-[var(--star-fg-2)]">
          {picked.getFullYear()} 年 {picked.getMonth() + 1} 月 · {WEEKDAY[picked.getDay()]}
        </p>

        <div className="mt-5 space-y-2 border-t border-[var(--star-border)] pt-4">
          {(events[keyOf(picked)] ?? []).length ? (
            events[keyOf(picked)].map((event) => (
              <div
                key={event}
                className="flex items-center gap-2 rounded-[var(--star-radius-sm)] bg-[var(--star-primary-soft)] px-2.5 py-2 text-xs text-[var(--star-primary)]"
              >
                <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                {event}
              </div>
            ))
          ) : (
            <p className="text-xs text-[var(--star-fg-3)]">今天没有安排。</p>
          )}
        </div>

        <div className="mt-5 grid gap-2 border-t border-[var(--star-border)] pt-4 text-[10px] text-[var(--star-fg-3)]">
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-[var(--star-primary)]" />
            选中日期
          </span>
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-full ring-1 ring-inset ring-[var(--star-primary)]/45" />
            今天
          </span>
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-full border border-dashed border-[var(--star-border-strong)] opacity-50" />
            禁用日期
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--star-border)] pt-4">
          <span className="flex flex-col gap-0.5">
            <span className="text-xs font-medium text-[var(--star-fg)]">禁用周日</span>
            <span className="text-[10px] text-[var(--star-fg-3)]">disabledDate 示例</span>
          </span>
          <Switch
            size="sm"
            checked={disableSunday}
            onCheckedChange={(next) => {
              setDisableSunday(next);
              if (next && picked.getDay() === 0) {
                setPicked(new Date(picked.getFullYear(), picked.getMonth(), picked.getDate() + 1));
              }
            }}
            aria-label="禁用周日"
          />
        </div>
      </aside>
    </div>
  );
}

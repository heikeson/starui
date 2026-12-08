import { useState } from "react";
import { Calendar, CalendarAgenda, Switch, type CalendarEvent } from "@heikeson/starui";

const WEEKDAY = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

/** 日历：大月视图、跨天事件、区间高亮、紧凑月视图与年视图。 */
export function CalendarDemo() {
  const today = new Date();
  const [month, setMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [picked, setPicked] = useState(today);
  const [disableSunday, setDisableSunday] = useState(false);
  const [showRange, setShowRange] = useState(true);
  const [activeEvent, setActiveEvent] = useState<CalendarEvent>();

  const day = (date: number) => new Date(month.getFullYear(), month.getMonth(), date);
  const events: CalendarEvent[] = [
    { id: "checkin", date: day(3), title: "09:30 每日签到", tone: "warning" },
    { id: "island", date: day(6), title: "14:00 开荒新岛", tone: "success" },
    {
      id: "harvest",
      date: day(13),
      end: day(16),
      title: "海岛丰收祭",
      color: "var(--star-warning)",
    },
    { id: "fishing", date: day(19), title: "钓鱼大赛", tone: "danger" },
    { id: "fruit", date: day(24), title: "摘果子", tone: "success" },
    { id: "flower", date: day(24), title: "浇花", tone: "warning" },
    { id: "mail", date: day(24), title: "整理邮件", tone: "neutral" },
    { id: "plan", date: day(24), title: "周计划", tone: "primary" },
    { id: "release", date: day(28), title: "组件发布", tone: "primary" },
  ];
  const range = showRange
    ? { start: day(14), end: day(20) }
    : undefined;
  const pickedEvents = events.filter((event) => {
    const end = event.end ?? event.date;
    return dateKey(picked) >= dateKey(new Date(event.date)) &&
      dateKey(picked) <= dateKey(new Date(end));
  });

  return (
    <div className="flex w-full flex-col gap-5">
      <Calendar
        className="pg-calendar-large"
        size="lg"
        month={month}
        onMonthChange={setMonth}
        value={picked}
        onSelect={setPicked}
        events={events}
        range={range}
        maxEventLanes={3}
        disabledDate={disableSunday ? (date) => date.getDay() === 0 : undefined}
        onEventClick={setActiveEvent}
      />

      <CalendarAgenda
        className="pg-calendar-agenda"
        month={month}
        onMonthChange={setMonth}
        value={picked}
        onSelect={setPicked}
        events={events}
        disabledDate={disableSunday ? (date) => date.getDay() === 0 : undefined}
        onEventClick={setActiveEvent}
      />

      <div className="flex flex-wrap items-start gap-4">
        <Calendar
          month={month}
          onMonthChange={setMonth}
          value={picked}
          onSelect={setPicked}
          events={events}
          disabledDate={disableSunday ? (date) => date.getDay() === 0 : undefined}
        />
        <Calendar mode="year" value={picked} onSelect={setPicked} />

        <aside className="min-w-64 flex-1 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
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
            {activeEvent ? (
              <button
                type="button"
                onClick={() => setActiveEvent(undefined)}
                className="flex w-full items-center gap-2 rounded-[var(--star-radius-sm)] bg-[var(--star-primary-soft)] px-2.5 py-2 text-left text-xs text-[var(--star-primary)]"
              >
                <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate">{activeEvent.title}</span>
                <span aria-hidden="true">×</span>
              </button>
            ) : null}
            {pickedEvents.length ? (
              pickedEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center gap-2 rounded-[var(--star-radius-sm)] bg-[var(--star-primary-soft)] px-2.5 py-2 text-xs text-[var(--star-primary)]"
                >
                  <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{event.title}</span>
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
              <span className="h-2 w-4 rounded-full bg-[var(--star-warning)]/20" />
              区间高亮
            </span>
          </div>

          <div className="mt-4 grid gap-3 border-t border-[var(--star-border)] pt-4">
            <span className="flex items-center justify-between gap-3">
              <span className="flex flex-col gap-0.5">
                <span className="text-xs font-medium text-[var(--star-fg)]">显示区间</span>
                <span className="text-[10px] text-[var(--star-fg-3)]">range 只做视觉高亮</span>
              </span>
              <Switch
                size="sm"
                checked={showRange}
                onCheckedChange={setShowRange}
                aria-label="显示区间"
              />
            </span>
            <span className="flex items-center justify-between gap-3">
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
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

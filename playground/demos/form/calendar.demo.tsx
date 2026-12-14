import { useState } from "react";
import { Calendar, CalendarAgenda, Switch, type CalendarEvent } from "@heikeson/starui";
import { useI18n } from "../../i18n";

const MONTHS_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

/** 日历：大月视图、跨天事件、区间高亮、紧凑月视图与年视图。 */
export function CalendarDemo() {
  const { t } = useI18n();
  const weekday = [
    t("周日", "Sun"),
    t("周一", "Mon"),
    t("周二", "Tue"),
    t("周三", "Wed"),
    t("周四", "Thu"),
    t("周五", "Fri"),
    t("周六", "Sat"),
  ];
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
    { id: "checkin", date: day(3), title: t("09:30 每日签到", "09:30 Daily check-in"), tone: "warning" },
    { id: "island", date: day(6), title: t("14:00 开荒新岛", "14:00 New island"), tone: "success" },
    {
      id: "harvest",
      date: day(13),
      end: day(16),
      title: t("海岛丰收祭", "Island Harvest Festival"),
      color: "var(--star-warning)",
    },
    { id: "fishing", date: day(19), title: t("钓鱼大赛", "Fishing contest"), tone: "danger" },
    { id: "fruit", date: day(24), title: t("摘果子", "Pick fruit"), tone: "success" },
    { id: "flower", date: day(24), title: t("浇花", "Water flowers"), tone: "warning" },
    { id: "mail", date: day(24), title: t("整理邮件", "Sort mail"), tone: "neutral" },
    { id: "plan", date: day(24), title: t("周计划", "Weekly plan"), tone: "primary" },
    { id: "release", date: day(28), title: t("组件发布", "Component release"), tone: "primary" },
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
            {t(
              `${picked.getFullYear()} 年 ${picked.getMonth() + 1} 月`,
              `${MONTHS_EN[picked.getMonth()]} ${picked.getFullYear()}`,
            )} · {weekday[picked.getDay()]}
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
              <p className="text-xs text-[var(--star-fg-3)]">{t("今天没有安排。", "Nothing scheduled today.")}</p>
            )}
          </div>

          <div className="mt-5 grid gap-2 border-t border-[var(--star-border)] pt-4 text-[10px] text-[var(--star-fg-3)]">
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-[var(--star-primary)]" />
              {t("选中日期", "Selected date")}
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-full ring-1 ring-inset ring-[var(--star-primary)]/45" />
              {t("今天", "Today")}
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-4 rounded-full bg-[var(--star-warning)]/20" />
              {t("区间高亮", "Range highlight")}
            </span>
          </div>

          <div className="mt-4 grid gap-3 border-t border-[var(--star-border)] pt-4">
            <span className="flex items-center justify-between gap-3">
              <span className="flex flex-col gap-0.5">
                <span className="text-xs font-medium text-[var(--star-fg)]">{t("显示区间", "Show range")}</span>
                <span className="text-[10px] text-[var(--star-fg-3)]">
                  {t("range 只做视觉高亮", "range only highlights visually")}
                </span>
              </span>
              <Switch
                size="sm"
                checked={showRange}
                onCheckedChange={setShowRange}
                aria-label={t("显示区间", "Show range")}
              />
            </span>
            <span className="flex items-center justify-between gap-3">
              <span className="flex flex-col gap-0.5">
                <span className="text-xs font-medium text-[var(--star-fg)]">{t("禁用周日", "Disable Sundays")}</span>
                <span className="text-[10px] text-[var(--star-fg-3)]">
                  {t("disabledDate 示例", "disabledDate example")}
                </span>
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
                aria-label={t("禁用周日", "Disable Sundays")}
              />
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

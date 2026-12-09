"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ScopedPortal } from "../portal";
import dayjs from "dayjs";
import { cn } from "../../lib/cn";
import { customSizeStyle } from "../../lib/control-size";
import { useControllableState } from "../../hooks";
import { buildMonthGrid } from "../calendar";

/** 日期选择模式 */
export type DatePickerMode = "date" | "month" | "year" | "range";

/** 日期选择器尺寸 */
export type DatePickerSize = "small" | "medium" | "large";

/** 日期值 */
export type DatePickerValue = Date | [Date, Date];

/** 日期选择器属性 */
export interface DatePickerProps {
  /** 模式，默认 date */
  mode?: DatePickerMode;
  /** 尺寸，默认 medium；传数字按 px 高度自定义 */
  size?: DatePickerSize | number;
  /** 受控值 */
  value?: DatePickerValue;
  /** 非受控初始值 */
  defaultValue?: DatePickerValue;
  /** 值变化回调 */
  onValueChange?: (value: DatePickerValue | undefined) => void;
  /** dayjs 格式，默认 YYYY-MM-DD */
  format?: string;
  /** 可清空，默认 true */
  allowClear?: boolean;
  /** 禁用 */
  disabled?: boolean;
  /** 占位 */
  placeholder?: string;
  /** 禁用日期 */
  disabledDate?: (date: Date) => boolean;
  /** 底部自定义内容；不传时显示「今天 / 清空」 */
  footer?: ReactNode;
  /** 无障碍名称 */
  label?: string;
  /** 追加到根节点的类名 */
  className?: string;
}

const SIZE_CLASS: Record<DatePickerSize, string> = {
  small: "h-[var(--star-control-h-sm)] px-2.5 text-xs",
  medium: "h-[var(--star-control-h-md)] px-3 text-sm",
  large: "h-[var(--star-control-h-lg)] px-4 text-base",
};

const WEEK = ["一", "二", "三", "四", "五", "六", "日"];
const sameDay = (a: Date, b: Date) => dayjs(a).isSame(dayjs(b), "day");
const startOfDay = (date: Date) => dayjs(date).startOf("day").toDate();

function displayValue(value: DatePickerValue | undefined, format: string) {
  if (!value) return "";
  if (Array.isArray(value)) {
    return `${dayjs(value[0]).format(format)} ~ ${dayjs(value[1]).format(format)}`;
  }
  return dayjs(value).format(format);
}

interface GridProps {
  month: Date;
  mode: DatePickerMode;
  value?: DatePickerValue;
  pendingStart?: Date;
  disabledDate?: (date: Date) => boolean;
  onPick: (date: Date) => void;
  onShift: (step: number) => void;
}

function DateGrid({
  month,
  mode,
  value,
  pendingStart,
  disabledDate,
  onPick,
  onShift,
}: GridProps) {
  const view = dayjs(month);
  const days = buildMonthGrid(view.year(), view.month());
  const selected = value ? (Array.isArray(value) ? value : [value]) : [];
  const rangeStart = pendingStart ?? (Array.isArray(value) ? value[0] : undefined);
  const rangeEnd = Array.isArray(value) && !pendingStart ? value[1] : undefined;

  function inRange(date: Date) {
    if (mode !== "range" || !rangeStart || !rangeEnd) return false;
    const time = startOfDay(date).getTime();
    return time > startOfDay(rangeStart).getTime() && time < startOfDay(rangeEnd).getTime();
  }

  function moveFocus(event: React.KeyboardEvent<HTMLDivElement>) {
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>("[data-date-cell]:not(:disabled)"),
    );
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0) {
      buttons[0]?.focus();
      return;
    }
    const delta = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" ? -7 : 7;
    buttons[Math.min(buttons.length - 1, Math.max(0, index + delta))]?.focus();
  }

  if (mode === "month") {
    return (
      <div className="w-64">
        <GridHeader
          label={`${view.year()} 年`}
          onPrev={() => onShift(-12)}
          onNext={() => onShift(12)}
        />
        <div className="mt-2 grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, index) => {
            const date = new Date(view.year(), index, 1);
            const active = value && !Array.isArray(value) && dayjs(value).isSame(date, "month");
            return (
              <button
                key={index}
                type="button"
                data-date-cell=""
                disabled={disabledDate?.(date)}
                onClick={() => onPick(date)}
                className={cn(
                  "h-9 rounded-[var(--star-radius-sm)] text-sm transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                  active
                    ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                    : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)]",
                  disabledDate?.(date) && "cursor-not-allowed opacity-35",
                )}
              >
                {index + 1} 月
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (mode === "year") {
    const startYear = view.year() - 5;
    return (
      <div className="w-64">
        <GridHeader
          label={`${startYear} – ${startYear + 11}`}
          onPrev={() => onShift(-144)}
          onNext={() => onShift(144)}
        />
        <div className="mt-2 grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, index) => {
            const year = startYear + index;
            const date = new Date(year, 0, 1);
            const active = value && !Array.isArray(value) && dayjs(value).year() === year;
            return (
              <button
                key={year}
                type="button"
                data-date-cell=""
                disabled={disabledDate?.(date)}
                onClick={() => onPick(date)}
                className={cn(
                  "h-9 rounded-[var(--star-radius-sm)] text-sm transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                  active
                    ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                    : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)]",
                  disabledDate?.(date) && "cursor-not-allowed opacity-35",
                )}
              >
                {year}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="w-64">
      <GridHeader
        label={`${view.year()} 年 ${String(view.month() + 1).padStart(2, "0")} 月`}
        onPrev={() => onShift(-1)}
        onNext={() => onShift(1)}
      />
      <div className="mt-2 grid grid-cols-7 text-center text-[11px] text-[var(--star-fg-3)]">
        {WEEK.map((label) => (
          <span key={label} className="py-1">{label}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1" onKeyDown={moveFocus}>
        {days.map((date) => {
          const outside = date.getMonth() !== view.month();
          const active = selected.some((item) => sameDay(item, date));
          const middle = inRange(date);
          return (
            <button
              key={date.toISOString()}
              type="button"
              data-date-cell=""
              disabled={disabledDate?.(date)}
              onClick={() => onPick(date)}
              aria-label={dayjs(date).format("YYYY-MM-DD")}
              aria-pressed={active}
              className={cn(
                "inline-flex h-8 items-center justify-center rounded-[var(--star-radius-sm)] text-xs tabular-nums",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                outside && "text-[var(--star-fg-3)]/55",
                !outside && !active && "text-[var(--star-fg-2)]",
                middle && "bg-[var(--star-primary-soft)] text-[var(--star-fg)]",
                active
                  ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                  : "hover:bg-[var(--star-surface-2)]",
                disabledDate?.(date) && "cursor-not-allowed opacity-35",
              )}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function GridHeader({
  label,
  onPrev,
  onNext,
}: {
  label: string;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <button
        type="button"
        aria-label="上一页"
        onClick={onPrev}
        className="inline-flex size-7 items-center justify-center rounded-[var(--star-radius-sm)] text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
      >
        ‹
      </button>
      <p className="text-sm font-medium tabular-nums text-[var(--star-fg)]">{label}</p>
      <button
        type="button"
        aria-label="下一页"
        onClick={onNext}
        className="inline-flex size-7 items-center justify-center rounded-[var(--star-radius-sm)] text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
      >
        ›
      </button>
    </div>
  );
}

/**
 * 日期选择器
 * 触发器复用输入框外观，面板复用 Calendar 的 42 格月网格；range 模式并排两个月。
 * @param props 模式、尺寸、受控值与禁用规则
 * @returns 日期选择器
 */
export function DatePicker({
  mode = "date",
  size = "medium",
  value,
  defaultValue,
  onValueChange,
  format = "YYYY-MM-DD",
  allowClear = true,
  disabled = false,
  placeholder = "请选择日期",
  disabledDate,
  footer,
  label = "选择日期",
  className,
}: DatePickerProps) {
  const presetSize = typeof size === "number" ? "medium" : size;
  const sizeStyle = customSizeStyle(size);
  const [current, setCurrent] = useControllableState<DatePickerValue | undefined>({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<{
    left: number;
    top: number;
    width: number;
    maxHeight?: number;
  }>();
  const [view, setView] = useState(() => {
    const seed = current ? (Array.isArray(current) ? current[0] : current) : new Date();
    return dayjs(seed).startOf("month").toDate();
  });
  const [pendingStart, setPendingStart] = useState<Date | undefined>();
  const baseId = useId();
  const panelId = `${baseId}-date-panel`;
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !panelRef.current?.contains(target)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    let frame = 0;

    function place() {
      const trigger = triggerRef.current?.getBoundingClientRect();
      if (!trigger) return;
      const wideRange = mode === "range" && window.innerWidth >= 640;
      const width = Math.min(wideRange ? 554 : 282, window.innerWidth - 24);
      const naturalHeight = panelRef.current?.scrollHeight ?? 360;
      const edge = 12;
      const gap = 4;
      const below = window.innerHeight - trigger.bottom - gap - edge;
      const above = trigger.top - gap - edge;
      const preferAbove = below < Math.min(naturalHeight, 400) && above > below;
      const available = Math.max(140, preferAbove ? above : below);
      // 只在空间不足时限制高度，避免面板刚好放下时外层出现细碎滚动条
      const maxHeight = naturalHeight > available ? available : undefined;
      const height = Math.min(naturalHeight, available);
      const top = preferAbove
        ? trigger.top - gap - height
        : Math.min(trigger.bottom + gap, window.innerHeight - edge - height);
      setPosition({
        left: Math.min(Math.max(edge, trigger.left), window.innerWidth - width - edge),
        top: Math.max(edge, top),
        width,
        maxHeight,
      });
    }

    function queuePlace() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        place();
      });
    }

    function handleScroll(event: Event) {
      if (event.target instanceof Node && panelRef.current?.contains(event.target)) return;
      queuePlace();
    }

    place();
    const initialFrame = window.requestAnimationFrame(place);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", handleScroll, true);
    return () => {
      window.cancelAnimationFrame(initialFrame);
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [open, mode]);

  useEffect(() => {
    if (!open) {
      setPendingStart(undefined);
      return;
    }
    const seed = current ? (Array.isArray(current) ? current[0] : current) : new Date();
    setView(dayjs(seed).startOf("month").toDate());
  }, [open, current]);

  function pick(date: Date) {
    if (disabledDate?.(date)) return;
    const normalized = startOfDay(date);
    if (mode === "range") {
      if (!pendingStart) {
        setPendingStart(normalized);
        setCurrent([normalized, normalized]);
        return;
      }
      const range: [Date, Date] =
        normalized.getTime() < pendingStart.getTime()
          ? [normalized, pendingStart]
          : [pendingStart, normalized];
      setPendingStart(undefined);
      setCurrent(range);
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    setCurrent(normalized);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function today() {
    const date = new Date();
    pick(date);
    if (mode !== "date") setView(dayjs(date).startOf("month").toDate());
  }

  function clear() {
    setCurrent(undefined);
    setPendingStart(undefined);
  }

  const text = displayValue(current, format);

  return (
    <div
      ref={rootRef}
      data-star-date-picker=""
      className={cn("relative inline-flex flex-col", className)}
    >
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        disabled={disabled}
        onClick={() => setOpen((state) => !state)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={cn(
          "inline-flex min-w-52 items-center justify-between gap-2 rounded-[var(--star-radius-sm)] border",
          "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg)]",
          "transition-[border-color,box-shadow] duration-[var(--star-duration)]",
          "hover:border-[var(--star-fg-3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          SIZE_CLASS[presetSize],
        )}
        style={sizeStyle}
      >
        <span className={cn("truncate tabular-nums", !text && "text-[var(--star-fg-3)]")}>
          {text || placeholder}
        </span>
        <span className="flex items-center gap-1">
          {allowClear && text ? (
            <span
              role="button"
              tabIndex={0}
              aria-label="清除日期"
              onClick={(event) => {
                event.stopPropagation();
                clear();
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  event.stopPropagation();
                  clear();
                }
              }}
              className="inline-flex size-4 items-center justify-center rounded-full text-[var(--star-fg-3)] hover:bg-[var(--star-surface-2)]"
            >
              ×
            </span>
          ) : null}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4 text-[var(--star-fg-3)]">
            <rect x="4" y="5.5" width="16" height="14" rx="2" />
            <path d="M8 3.5v4M16 3.5v4M4 10h16" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      {open && mounted
        ? (
        <ScopedPortal>
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-label={label}
            data-star-motion=""
            data-star-picker-panel=""
            data-star-scroll=""
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                setOpen(false);
                triggerRef.current?.focus();
              }
            }}
            style={{
              left: position?.left ?? 0,
              top: position?.top ?? 0,
              width: position?.width,
              maxHeight: position?.maxHeight,
              visibility: position ? "visible" : "hidden",
            }}
            className={cn(
              "fixed z-[65] overflow-y-auto rounded-[var(--star-radius-md)] border",
              "border-[var(--star-border)] bg-[var(--star-surface)] p-3 shadow-[var(--star-shadow-pop)]",
            )}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <DateGrid
                month={view}
                mode={mode}
                value={current}
                pendingStart={pendingStart}
                disabledDate={disabledDate}
                onPick={pick}
                onShift={(step) => setView((date) => dayjs(date).add(step, "month").toDate())}
              />
              {mode === "range" ? (
                <DateGrid
                  month={dayjs(view).add(1, "month").toDate()}
                  mode="date"
                  value={current}
                  pendingStart={pendingStart}
                  disabledDate={disabledDate}
                  onPick={pick}
                  onShift={(step) => setView((date) => dayjs(date).add(step, "month").toDate())}
                />
              ) : null}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[var(--star-border)] pt-2">
              {footer ?? (
                <>
                  <button
                    type="button"
                    onClick={today}
                    className="rounded-[var(--star-radius-xs)] px-2 py-1 text-xs text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                  >
                    今天
                  </button>
                  <button
                    type="button"
                    onClick={clear}
                    className="rounded-[var(--star-radius-xs)] px-2 py-1 text-xs text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                  >
                    清空
                  </button>
                </>
              )}
            </div>
          </div>
        </ScopedPortal>
        )
        : null}
    </div>
  );
}

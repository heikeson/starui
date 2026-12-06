"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import dayjs from "dayjs";
import { Calendar } from "../calendar";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";

/** 日期时间选择器尺寸 */
export type DateTimePickerSize = "small" | "medium" | "large";

/** 日期时间选择器属性 */
export interface DateTimePickerProps {
  /** 受控值 */
  value?: Date;
  /** 非受控初始值 */
  defaultValue?: Date;
  /** 值变化回调 */
  onValueChange?: (value: Date | undefined) => void;
  /** dayjs 格式，包含 ss 时显示秒列 */
  format?: string;
  /** 分钟步长 */
  minuteStep?: 1 | 5 | 15 | 30;
  /** 尺寸，默认 medium */
  size?: DateTimePickerSize;
  /** 可清空，默认 true */
  allowClear?: boolean;
  /** 禁用 */
  disabled?: boolean;
  /** 占位 */
  placeholder?: string;
  /** 禁用日期 */
  disabledDate?: (date: Date) => boolean;
  /** 无障碍名称 */
  label?: string;
  className?: string;
}

const SIZE_CLASS: Record<DateTimePickerSize, string> = {
  small: "h-8 px-2.5 text-xs",
  medium: "h-10 px-3 text-sm",
  large: "h-12 px-4 text-base",
};

const COLUMN_HEIGHT = 300;
const ITEM_HEIGHT = 30;
const pad = (value: number) => String(value).padStart(2, "0");
const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);

function normalize(date: Date, showSeconds: boolean) {
  const next = new Date(date);
  next.setMilliseconds(0);
  if (!showSeconds) next.setSeconds(0);
  return next;
}

interface TimeColumnProps {
  label: string;
  values: number[];
  value: number;
  onChange: (value: number) => void;
}

function TimeColumn({ label, values, value, onChange }: TimeColumnProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-time-value="${value}"]`);
    if (!list || !item) return;
    const listRect = list.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    list.scrollTop = Math.max(
      0,
      list.scrollTop + itemRect.top - listRect.top - list.clientHeight / 2 + item.clientHeight / 2,
    );
  }, [value]);

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1" role="group" aria-label={label}>
      <p className="text-center text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--star-fg-3)]">
        {label}
      </p>
      <div
        ref={listRef}
        data-star-scroll=""
        className="overflow-y-auto rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-1"
        style={{ height: COLUMN_HEIGHT }}
      >
        {values.map((item) => (
          <button
            key={item}
            type="button"
            data-time-value={item}
            aria-pressed={value === item}
            onClick={() => onChange(item)}
            style={{ height: ITEM_HEIGHT }}
            className={cn(
              "flex w-full items-center justify-center rounded-[6px] text-sm tabular-nums",
              "transition-[background-color,color,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
              value === item
                ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface)] hover:text-[var(--star-fg)]",
            )}
          >
            {pad(item)}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * 日期时间选择器
 * 单面板同时选择日期与时间：左侧 Calendar，右侧时 / 分 / 秒列，底部「现在 / 取消 / 确定」。
 * `format` 含 `ss` 时显示秒列；面板 portal 到 body，避免被祖先滚动容器裁切。
 * 受控与非受控都通过 `useControllableState` 统一。
 * @param props 受控值、格式、步长与禁用规则
 * @returns 日期时间选择器
 */
export function DateTimePicker({
  value,
  defaultValue,
  onValueChange,
  format = "YYYY-MM-DD HH:mm",
  minuteStep = 5,
  size = "medium",
  allowClear = true,
  disabled = false,
  placeholder = "请选择日期时间",
  disabledDate,
  label = "选择日期时间",
  className,
}: DateTimePickerProps) {
  const [current, setCurrent] = useControllableState<Date | undefined>({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => startOfMonth(current ?? new Date()));
  const [draft, setDraft] = useState<Date | undefined>(() => current);
  const [position, setPosition] = useState<{
    left: number;
    top: number;
    width: number;
    maxHeight: number;
  }>();
  const showSeconds = format.includes("ss");
  const baseId = useId();
  const panelId = `${baseId}-datetime-panel`;
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const seed = normalize(current ?? new Date(), showSeconds);
    setDraft(seed);
    setView(startOfMonth(seed));
    function outside(event: PointerEvent) {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !panelRef.current?.contains(target)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open, current, showSeconds]);

  useLayoutEffect(() => {
    if (!open) return;
    function place() {
      const trigger = triggerRef.current?.getBoundingClientRect();
      const panel = panelRef.current;
      if (!trigger) return;
      const width = Math.min(512, window.innerWidth - 24);
      const naturalHeight = panel?.scrollHeight ?? 440;
      const below = window.innerHeight - trigger.bottom - 12;
      const above = trigger.top - 12;
      const preferAbove = below < Math.min(naturalHeight, 440) && above > below;
      const maxHeight = Math.max(260, preferAbove ? above : below);
      const top = preferAbove
        ? Math.max(12, trigger.top - 4 - Math.min(naturalHeight, maxHeight))
        : Math.min(trigger.bottom + 4, window.innerHeight - 260);
      setPosition({
        left: Math.max(12, Math.min(trigger.left, window.innerWidth - width - 12)),
        top,
        width,
        maxHeight,
      });
    }
    place();
    const frame = window.requestAnimationFrame(place);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  function updateDate(date: Date) {
    setDraft((previous) => {
      const base = previous ?? normalize(new Date(), showSeconds);
      return normalize(
        new Date(
          date.getFullYear(),
          date.getMonth(),
          date.getDate(),
          base.getHours(),
          base.getMinutes(),
          showSeconds ? base.getSeconds() : 0,
        ),
        showSeconds,
      );
    });
  }

  function updateTime(part: "hours" | "minutes" | "seconds", next: number) {
    setDraft((previous) => {
      const date = normalize(previous ?? new Date(), showSeconds);
      if (part === "hours") date.setHours(next);
      if (part === "minutes") date.setMinutes(next);
      if (part === "seconds") date.setSeconds(next);
      return date;
    });
  }

  function confirm() {
    if (!draft) return;
    setCurrent(normalize(draft, showSeconds));
    setOpen(false);
    triggerRef.current?.focus();
  }

  function cancel() {
    setDraft(current);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function now() {
    const next = normalize(new Date(), showSeconds);
    setDraft(next);
    setView(startOfMonth(next));
  }

  function clear() {
    setCurrent(undefined);
    setDraft(undefined);
  }

  const text = current ? dayjs(current).format(format) : "";
  const draftDate = draft ?? new Date();
  const minuteValues = Array.from(
    { length: Math.ceil(60 / minuteStep) },
    (_, index) => index * minuteStep,
  );

  return (
    <div ref={rootRef} className={cn("relative inline-flex flex-col", className)}>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-haspopup="dialog"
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
          "inline-flex min-w-60 items-center justify-between gap-2 rounded-[var(--star-radius-sm)] border",
          "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg)]",
          "transition-[border-color,box-shadow] duration-[var(--star-duration)]",
          "hover:border-[var(--star-fg-3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          SIZE_CLASS[size],
        )}
      >
        <span className={cn("truncate tabular-nums", !text && "text-[var(--star-fg-3)]")}>
          {text || placeholder}
        </span>
        <span className="flex items-center gap-1">
          {allowClear && text ? (
            <span
              role="button"
              tabIndex={0}
              aria-label="清除日期时间"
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
              className="inline-flex size-4 items-center justify-center rounded-full text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]"
            >
              ×
            </span>
          ) : null}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
            className="size-4 text-[var(--star-fg-3)]"
          >
            <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
            <path d="M8 3.5v3M16 3.5v3M3.5 9.5h17" strokeLinecap="round" />
            <circle cx="12" cy="14" r="2.3" />
            <path d="M12 13v1.2l.8.6" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      {open && mounted
        ? createPortal(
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
              cancel();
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
          <div className="flex flex-col gap-3 sm:flex-row">
            <Calendar
              value={draft}
              month={view}
              onMonthChange={setView}
              onSelect={updateDate}
              disabledDate={disabledDate}
              className="w-full shrink-0 border-0 bg-transparent p-0 shadow-none sm:w-[19rem]"
            />

            <div className="flex min-w-0 flex-1 gap-2 border-t border-[var(--star-border)] pt-3 sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
              <TimeColumn
                label="时"
                values={Array.from({ length: 24 }, (_, index) => index)}
                value={draftDate.getHours()}
                onChange={(next) => updateTime("hours", next)}
              />
              <TimeColumn
                label="分"
                values={minuteValues}
                value={draftDate.getMinutes()}
                onChange={(next) => updateTime("minutes", next)}
              />
              {showSeconds ? (
                <TimeColumn
                  label="秒"
                  values={Array.from({ length: 60 }, (_, index) => index)}
                  value={draftDate.getSeconds()}
                  onChange={(next) => updateTime("seconds", next)}
                />
              ) : null}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--star-border)] pt-2">
            <button
              type="button"
              onClick={now}
              className="rounded-[6px] px-2 py-1 text-xs text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              现在
            </button>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={cancel}
                className="rounded-[6px] px-2.5 py-1 text-xs text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                取消
              </button>
              <button
                type="button"
                onClick={confirm}
                className="rounded-[6px] bg-[var(--star-primary)] px-3 py-1 text-xs font-medium text-[var(--star-primary-fg)] transition-[background-color,transform] hover:bg-[var(--star-primary-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                确定
              </button>
            </div>
          </div>
        </div>,
        document.body,
        )
        : null}
    </div>
  );
}

"use client";

import { useEffect, useId, useRef, useState } from "react";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { cn } from "../../lib/cn";
import { useControllableState } from "../../hooks";

dayjs.extend(customParseFormat);

/** 时间选择器尺寸 */
export type TimePickerSize = "small" | "medium" | "large";

/** 时间选择器属性 */
export interface TimePickerProps {
  /** 格式：HH:mm 或 HH:mm:ss */
  format?: "HH:mm" | "HH:mm:ss";
  /** 分钟步长 */
  step?: 1 | 5 | 15 | 30;
  /** 尺寸 */
  size?: TimePickerSize;
  /** 受控值 */
  value?: string;
  /** 非受控初始值 */
  defaultValue?: string;
  /** 值变化回调 */
  onValueChange?: (value: string) => void;
  /** 可清空，默认 true */
  clearable?: boolean;
  /** 禁用 */
  disabled?: boolean;
  /** 占位 */
  placeholder?: string;
  /** 无障碍名称 */
  label?: string;
  className?: string;
}

const SIZE_CLASS: Record<TimePickerSize, string> = {
  small: "h-8 px-2.5 text-xs",
  medium: "h-10 px-3 text-sm",
  large: "h-12 px-4 text-base",
};

const COLUMN_HEIGHT = 168;
const ITEM_HEIGHT = 28;
const pad = (value: number) => String(value).padStart(2, "0");

function parse(value: string) {
  const parsed = dayjs(value, ["HH:mm:ss", "HH:mm"], true);
  const source = parsed.isValid() ? parsed : dayjs();
  return { hour: source.hour(), minute: source.minute(), second: source.second() };
}

/**
 * 时间选择器
 * 时 / 分 / 秒三列，`format` 省略秒时只渲染两列；点「此刻」取当前时间，点「确定」提交。
 * @param props 格式、步长、受控值与尺寸
 * @returns 时间选择器
 */
export function TimePicker({
  format = "HH:mm",
  step = 1,
  size = "medium",
  value,
  defaultValue = "",
  onValueChange,
  clearable = true,
  disabled = false,
  placeholder = "请选择时间",
  label = "选择时间",
  className,
}: TimePickerProps) {
  const [current, setCurrent] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(() => parse(current));
  const baseId = useId();
  const panelId = `${baseId}-time-panel`;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const showSeconds = format === "HH:mm:ss";

  useEffect(() => {
    if (!open) return;
    setDraft(parse(current));
    function outside(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open, current]);

  function commit() {
    const next = showSeconds
      ? `${pad(draft.hour)}:${pad(draft.minute)}:${pad(draft.second)}`
      : `${pad(draft.hour)}:${pad(draft.minute)}`;
    setCurrent(next);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function now() {
    const date = dayjs();
    setDraft({ hour: date.hour(), minute: date.minute(), second: date.second() });
  }

  function column(
    key: "hour" | "minute" | "second",
    count: number,
    increment = 1,
    ariaLabel: string,
  ) {
    const items = Array.from({ length: Math.ceil(count / increment) }, (_, index) => index * increment);
    return (
      <div className="flex min-w-0 flex-1 flex-col gap-1" role="group" aria-label={ariaLabel}>
        <p className="text-center text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)]">
          {ariaLabel}
        </p>
        <div
          data-star-scroll=""
          className="overflow-y-auto rounded-[6px] bg-[var(--star-surface-2)] p-1"
          style={{ height: COLUMN_HEIGHT }}
        >
          {items.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={draft[key] === item}
              onClick={() => setDraft((state) => ({ ...state, [key]: item }))}
              className={cn(
                "flex w-full items-center justify-center rounded-[4px] text-sm tabular-nums",
                "transition-colors duration-[var(--star-duration-fast)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                draft[key] === item
                  ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                  : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface)]",
              )}
              style={{ height: ITEM_HEIGHT }}
            >
              {pad(item)}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef} className={cn("relative inline-flex flex-col", className)}>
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
          "inline-flex min-w-44 items-center justify-between gap-2 rounded-[var(--star-radius-sm)] border",
          "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg)]",
          "transition-[border-color,box-shadow] duration-[var(--star-duration)]",
          "hover:border-[var(--star-fg-3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          SIZE_CLASS[size],
        )}
      >
        <span className={cn("truncate tabular-nums", !current && "text-[var(--star-fg-3)]")}>
          {current || placeholder}
        </span>
        <span className="flex items-center gap-1">
          {clearable && current ? (
            <span
              role="button"
              tabIndex={0}
              aria-label="清除时间"
              onClick={(event) => {
                event.stopPropagation();
                setCurrent("");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  event.stopPropagation();
                  setCurrent("");
                }
              }}
              className="inline-flex size-4 items-center justify-center rounded-full text-[var(--star-fg-3)] hover:bg-[var(--star-surface-2)]"
            >
              ×
            </span>
          ) : null}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4 text-[var(--star-fg-3)]">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label={label}
          data-star-motion=""
          data-star-picker-panel=""
          className={cn(
            "absolute left-0 top-full z-40 mt-1 w-64 rounded-[var(--star-radius-md)] border",
            "border-[var(--star-border)] bg-[var(--star-surface)] p-3 shadow-[var(--star-shadow-pop)]",
          )}
        >
          <div className="flex gap-2">
            {column("hour", 24, 1, "时")}
            {column("minute", 60, step, "分")}
            {showSeconds ? column("second", 60, 1, "秒") : null}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-[var(--star-border)] pt-2">
            <button
              type="button"
              onClick={now}
              className="rounded-[4px] px-2 py-1 text-xs text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              此刻
            </button>
            <button
              type="button"
              onClick={commit}
              className="rounded-[4px] bg-[var(--star-primary)] px-3 py-1 text-xs font-medium text-[var(--star-primary-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              确定
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

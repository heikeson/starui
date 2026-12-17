"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ScopedPortal } from "../portal";
import dayjs from "dayjs";
import { Calendar } from "../calendar";
import { TimeColumn } from "../time-picker/time-column";
import { useControllableState } from "../../hooks";
import { useAnchoredPanel } from "../../hooks/use-anchored-panel";
import { useDismissOnOutside } from "../../hooks/use-dismiss-on-outside";
import { useFocusOnOpen } from "../../hooks/use-focus-on-open";
import { startOfMonth, truncateSeconds as normalize } from "../../lib/date";
import { cn } from "../../lib/cn";
import { customSizeStyle } from "../../lib/control-size";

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
  /** 尺寸，默认 medium；传数字按 px 高度自定义 */
  size?: DateTimePickerSize | number;
  /** 可清空，默认 true */
  allowClear?: boolean;
  /** 禁用 */
  disabled?: boolean;
  /** 占位 */
  placeholder?: string;
  /** 时间列循环滚动，默认关闭 */
  infiniteScroll?: boolean;
  /** 禁用日期 */
  disabledDate?: (date: Date) => boolean;
  /** 无障碍名称 */
  label?: string;
  /** 追加到根节点的类名 */
  className?: string;
}

const SIZE_CLASS: Record<DateTimePickerSize, string> = {
  small: "h-[var(--star-control-h-sm)] px-2.5 text-xs",
  medium: "h-[var(--star-control-h-md)] px-3 text-sm",
  large: "h-[var(--star-control-h-lg)] px-4 text-base",
};

const COLUMN_HEIGHT = 300;
const ITEM_HEIGHT = 30;
const HOURS = Array.from({ length: 24 }, (_, index) => index);
const SECONDS = Array.from({ length: 60 }, (_, index) => index);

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
  infiniteScroll = false,
  disabledDate,
  label = "选择日期时间",
  className,
}: DateTimePickerProps) {
  const presetSize = typeof size === "number" ? "medium" : size;
  const sizeStyle = customSizeStyle(size);
  const [current, setCurrent] = useControllableState<Date | undefined>({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => startOfMonth(current ?? new Date()));
  const [draft, setDraft] = useState<Date | undefined>(() => current);
  const showSeconds = format.includes("ss");
  const baseId = useId();
  const panelId = `${baseId}-datetime-panel`;
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  // 日历 + 时间列的单面板：512 宽、440 自然高度，窄屏交给 hook 铺满视口
  const position = useAnchoredPanel({
    open,
    triggerRef,
    panelRef,
    width: 512,
    naturalHeight: 440,
    flipThreshold: 440,
    minUsableHeight: 260,
    narrowBreakpoint: 640,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const seed = normalize(current ?? new Date(), showSeconds);
    setDraft(seed);
    setView(startOfMonth(seed));
  }, [open, current, showSeconds]);

  useDismissOnOutside({
    enabled: open,
    keepRefs: [rootRef, panelRef],
    onDismiss: () => setOpen(false),
  });

  // 面板在 body 末尾：打开后把焦点交给日历，键盘才能继续用方向键选日
  useFocusOnOpen({ open, panelRef, selector: "[data-calendar-day]:not(:disabled)" });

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
  const minuteValues = useMemo(
    () =>
      Array.from(
        { length: Math.ceil(60 / minuteStep) },
        (_, index) => index * minuteStep,
      ),
    [minuteStep],
  );

  return (
    <div
      ref={rootRef}
      data-star-date-time-picker=""
      className={cn("relative flex w-full min-w-0 flex-col", className)}
    >
      <div
        ref={triggerRef}
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-haspopup="dialog"
        aria-disabled={disabled || undefined}
        onClick={() => !disabled && setOpen((state) => !state)}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === "Escape") setOpen(false);
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={cn(
          "flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[var(--star-radius-sm)] border",
          "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg)]",
          "transition-[border-color,box-shadow] duration-[var(--star-duration)]",
          "hover:border-[var(--star-fg-3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          disabled && "cursor-not-allowed opacity-50",
          SIZE_CLASS[presetSize],
        )}
        style={sizeStyle}
      >
        <span
          className={cn(
            "min-w-0 flex-1 truncate tabular-nums",
            !text && "text-[var(--star-fg-3)]",
          )}
        >
          {text || placeholder}
        </span>
        <span className="flex shrink-0 items-center gap-1">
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
              className="inline-flex size-4 items-center justify-center rounded-full text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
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
      </div>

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
            "fixed z-[var(--star-z-picker)] overflow-y-auto rounded-[var(--star-radius-md)] border",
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
                values={HOURS}
                value={draftDate.getHours()}
                onChange={(next) => updateTime("hours", next)}
                itemHeight={ITEM_HEIGHT}
                columnHeight={COLUMN_HEIGHT}
                infinite={infiniteScroll}
              />
              <TimeColumn
                label="分"
                values={minuteValues}
                value={draftDate.getMinutes()}
                onChange={(next) => updateTime("minutes", next)}
                itemHeight={ITEM_HEIGHT}
                columnHeight={COLUMN_HEIGHT}
                infinite={infiniteScroll}
              />
              {showSeconds ? (
                <TimeColumn
                  label="秒"
                  values={SECONDS}
                  value={draftDate.getSeconds()}
                  onChange={(next) => updateTime("seconds", next)}
                  itemHeight={ITEM_HEIGHT}
                  columnHeight={COLUMN_HEIGHT}
                  infinite={infiniteScroll}
                />
              ) : null}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--star-border)] pt-2">
            <button
              type="button"
              onClick={now}
              className="rounded-[var(--star-radius-sm)] px-2 py-1 text-xs text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              现在
            </button>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={cancel}
                className="rounded-[var(--star-radius-sm)] px-2.5 py-1 text-xs text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                取消
              </button>
              <button
                type="button"
                onClick={confirm}
                className="rounded-[var(--star-radius-sm)] bg-[var(--star-primary)] px-3 py-1 text-xs font-medium text-[var(--star-primary-fg)] transition-[background-color,transform] hover:bg-[var(--star-primary-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                确定
              </button>
            </div>
          </div>
        </div>
        </ScopedPortal>
        )
        : null}
    </div>
  );
}

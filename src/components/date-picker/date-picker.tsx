"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ScopedPortal } from "../portal";
import dayjs from "dayjs";
import { cn } from "../../lib/cn";
import { customSizeStyle } from "../../lib/control-size";
import { startOfDay, startOfMonth } from "../../lib/date";
import { useControllableState } from "../../hooks";
import { useAnchoredPanel, type PanelViewport } from "../../hooks/use-anchored-panel";
import { useDismissOnOutside } from "../../hooks/use-dismiss-on-outside";
import { useFocusOnOpen } from "../../hooks/use-focus-on-open";
import { DateGrid } from "./date-picker-grid";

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

function displayValue(value: DatePickerValue | undefined, format: string) {
  if (!value) return "";
  if (Array.isArray(value)) {
    return `${dayjs(value[0]).format(format)} ~ ${dayjs(value[1]).format(format)}`;
  }
  return dayjs(value).format(format);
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
  const [view, setView] = useState(() => {
    const seed = current ? (Array.isArray(current) ? current[0] : current) : new Date();
    return startOfMonth(seed);
  });
  const [pendingStart, setPendingStart] = useState<Date | undefined>();
  const baseId = useId();
  const panelId = `${baseId}-date-panel`;
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  // 区间模式在宽屏要放下两个月：554；单月 282。引用必须稳定，否则定位 effect 每次渲染都重跑。
  const resolveWidth = useCallback(
    ({ viewport }: { viewport: PanelViewport }) =>
      mode === "range" && viewport.width >= 640 ? 554 : 282,
    [mode],
  );
  const position = useAnchoredPanel({
    open,
    triggerRef,
    panelRef,
    width: resolveWidth,
    naturalHeight: 360,
    flipThreshold: 400,
    minUsableHeight: 140,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useDismissOnOutside({
    enabled: open,
    keepRefs: [rootRef, panelRef],
    onDismiss: () => setOpen(false),
  });

  // 面板 portal 到 body 末尾：不主动移焦，键盘 Tab 会跳过整个日历
  useFocusOnOpen({ open, panelRef, selector: "[data-date-cell]:not(:disabled)" });

  useEffect(() => {
    if (!open) {
      setPendingStart(undefined);
      return;
    }
    const seed = current ? (Array.isArray(current) ? current[0] : current) : new Date();
    setView(startOfMonth(seed));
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
    if (mode !== "date") setView(startOfMonth(date));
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
      className={cn("relative flex w-full min-w-0 flex-col", className)}
    >
      <div
        ref={triggerRef}
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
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
              className="inline-flex size-4 items-center justify-center rounded-full text-[var(--star-fg-3)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              ×
            </span>
          ) : null}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4 text-[var(--star-fg-3)]">
            <rect x="4" y="5.5" width="16" height="14" rx="2" />
            <path d="M8 3.5v4M16 3.5v4M4 10h16" strokeLinecap="round" />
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
              "fixed z-[var(--star-z-picker)] overflow-y-auto rounded-[var(--star-radius-md)] border",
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

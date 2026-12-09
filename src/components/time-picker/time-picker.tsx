"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ScopedPortal } from "../portal";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { cn } from "../../lib/cn";
import { customSizeStyle } from "../../lib/control-size";
import { useControllableState } from "../../hooks";
import { TimeColumn } from "./time-column";

dayjs.extend(customParseFormat);

/** 时间选择器尺寸 */
export type TimePickerSize = "small" | "medium" | "large";

/** 时间选择器属性 */
export interface TimePickerProps {
  /** 格式：HH:mm 或 HH:mm:ss */
  format?: "HH:mm" | "HH:mm:ss";
  /** 分钟步长 */
  step?: 1 | 5 | 15 | 30;
  /** 尺寸；传数字按 px 高度自定义 */
  size?: TimePickerSize | number;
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
  /** 时间列循环滚动，默认关闭 */
  infiniteScroll?: boolean;
  /** 无障碍名称 */
  label?: string;
  /** 追加到根节点的类名 */
  className?: string;
}

const SIZE_CLASS: Record<TimePickerSize, string> = {
  small: "h-[var(--star-control-h-sm)] px-2.5 text-xs",
  medium: "h-[var(--star-control-h-md)] px-3 text-sm",
  large: "h-[var(--star-control-h-lg)] px-4 text-base",
};

const COLUMN_HEIGHT = 168;
const ITEM_HEIGHT = 28;
const pad = (value: number) => String(value).padStart(2, "0");
const HOURS = Array.from({ length: 24 }, (_, index) => index);
const SECONDS = Array.from({ length: 60 }, (_, index) => index);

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
  infiniteScroll = false,
  label = "选择时间",
  className,
}: TimePickerProps) {
  const presetSize = typeof size === "number" ? "medium" : size;
  const sizeStyle = customSizeStyle(size);
  const [current, setCurrent] = useControllableState({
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
  const [draft, setDraft] = useState(() => parse(current));
  const baseId = useId();
  const panelId = `${baseId}-time-panel`;
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const showSeconds = format === "HH:mm:ss";
  const minutes = useMemo(
    () => Array.from({ length: Math.ceil(60 / step) }, (_, index) => index * step),
    [step],
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    setDraft(parse(current));
    function outside(event: PointerEvent) {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !panelRef.current?.contains(target)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open, current]);

  useLayoutEffect(() => {
    if (!open) return;
    let frame = 0;

    function place() {
      const trigger = triggerRef.current?.getBoundingClientRect();
      if (!trigger) return;
      const width = Math.min(256, window.innerWidth - 24);
      const naturalHeight = panelRef.current?.scrollHeight ?? 260;
      const edge = 12;
      const gap = 4;
      const below = window.innerHeight - trigger.bottom - gap - edge;
      const above = trigger.top - gap - edge;
      const preferAbove = below < Math.min(naturalHeight, 360) && above > below;
      const available = Math.max(120, preferAbove ? above : below);
      // 空间足够时不限制高度：等于自然高度会因边框 / 取整多出 1~2px，
      // 让面板挂上一条几乎撑满的外层滚动条。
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
      // 时间列自己滚动不改变锚点，避免每帧重新测量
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
  }, [open]);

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

  return (
    <div
      ref={rootRef}
      data-star-time-picker=""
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
          "inline-flex min-w-44 items-center justify-between gap-2 rounded-[var(--star-radius-sm)] border",
          "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg)]",
          "transition-[border-color,box-shadow] duration-[var(--star-duration)]",
          "hover:border-[var(--star-fg-3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          SIZE_CLASS[presetSize],
        )}
        style={sizeStyle}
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
            <div className="flex gap-2">
              <TimeColumn
                label="时"
                values={HOURS}
                value={draft.hour}
                onChange={(next) => setDraft((state) => ({ ...state, hour: next }))}
                itemHeight={ITEM_HEIGHT}
                columnHeight={COLUMN_HEIGHT}
                infinite={infiniteScroll}
              />
              <TimeColumn
                label="分"
                values={minutes}
                value={draft.minute}
                onChange={(next) => setDraft((state) => ({ ...state, minute: next }))}
                itemHeight={ITEM_HEIGHT}
                columnHeight={COLUMN_HEIGHT}
                infinite={infiniteScroll}
              />
              {showSeconds ? (
                <TimeColumn
                  label="秒"
                  values={SECONDS}
                  value={draft.second}
                  onChange={(next) => setDraft((state) => ({ ...state, second: next }))}
                  itemHeight={ITEM_HEIGHT}
                  columnHeight={COLUMN_HEIGHT}
                  infinite={infiniteScroll}
                />
              ) : null}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[var(--star-border)] pt-2">
              <button
                type="button"
                onClick={now}
                className="rounded-[var(--star-radius-xs)] px-2 py-1 text-xs text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                此刻
              </button>
              <button
                type="button"
                onClick={commit}
                className="rounded-[var(--star-radius-xs)] bg-[var(--star-primary)] px-3 py-1 text-xs font-medium text-[var(--star-primary-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                确定
              </button>
            </div>
          </div>
        </ScopedPortal>
        )
        : null}
    </div>
  );
}

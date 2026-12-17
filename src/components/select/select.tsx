"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ScopedPortal } from "../portal";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { useAnchoredPanel } from "../../hooks/use-anchored-panel";
import { useDismissOnOutside } from "../../hooks/use-dismiss-on-outside";
import { CheckGlyph } from "../icon/glyphs";
import { cn } from "../../lib/cn";
import { customSizeStyle } from "../../lib/control-size";
import { EASE_IN_FAST, REDUCED_FADE, SPRING_POP } from "../../lib/motion";

/** 选项 */
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

/** 选择器状态 */
export type SelectStatus = "default" | "success" | "warning" | "error";

/** 选择器尺寸 */
export type SelectSize = "sm" | "md" | "lg";

/** 弹出方式：内联在触发器旁，或 portal 到 Dialog 上下文 / body 并自动上下翻转 */
export type SelectPopup = "inline" | "portal";

/** 面板方向；auto 会按可视空间自动上下翻转 */
export type SelectPlacement = "auto" | "top" | "bottom";

/** 选择值 */
export type SelectValue = string | string[];

/** 选择器属性 */
export interface SelectProps<V extends SelectValue = string> {
  /** 选项 */
  options: SelectOption[];
  /** 受控值；multiple 时传数组 */
  value?: V;
  /** 非受控初始值 */
  defaultValue?: V;
  /** 值变化回调 */
  onValueChange?: (value: V) => void;
  /** 未选中时的占位文本 */
  placeholder?: string;
  /** 尺寸，默认 md；传数字按 px 最小高度自定义 */
  size?: SelectSize | number;
  /** 状态 */
  status?: SelectStatus;
  /** 多选 */
  multiple?: boolean;
  /** 可搜索 */
  searchable?: boolean;
  /** 可清空 */
  clearable?: boolean;
  /** 禁用 */
  disabled?: boolean;
  /** 无障碍名称 */
  label?: string;
  /** 弹出方式，默认 inline；portal 优先挂到 Dialog 上下文，否则挂到 body */
  popup?: SelectPopup;
  /** 面板方向，默认 auto；上下空间不足时自动翻转 */
  placement?: SelectPlacement;
  /** portal 面板是否至少与触发器等宽，默认 true */
  matchTriggerWidth?: boolean;
  /** portal 面板挂载点；不传时优先最近的 Dialog 上下文，其次打开的 dialog，最后 body */
  portalContainer?: HTMLElement | null;
  /** 追加到根节点的类名 */
  className?: string;
}

const SIZE_CLASS: Record<SelectSize, string> = {
  sm: "min-h-[var(--star-control-h-sm)] px-2.5 text-xs",
  md: "min-h-[var(--star-control-h-md)] px-3 text-sm",
  lg: "min-h-[var(--star-control-h-lg)] px-4 text-base",
};

const STATUS_BORDER: Record<SelectStatus, string> = {
  default: "border-[var(--star-border-strong)]",
  success: "border-[var(--star-success)]",
  warning: "border-[var(--star-warning)]",
  error: "border-[var(--star-danger)]",
};

/**
 * 选择器
 * 触发器是 `combobox`，面板是 `listbox`：方向键移动、Enter 选中、Esc 收起；
 * multiple 用数组回写，searchable 在面板内过滤，clearable 可一键清空。
 * @param props 选项、受控值与交互开关
 * @returns 选择器
 */
export function Select<V extends SelectValue = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "请选择",
  size = "md",
  status = "default",
  multiple = false,
  searchable = false,
  clearable = false,
  disabled = false,
  label = "选择",
  popup = "inline",
  placement = "auto",
  matchTriggerWidth = true,
  portalContainer,
  className,
}: SelectProps<V>) {
  const presetSize = typeof size === "number" ? "md" : size;
  const sizeStyle = customSizeStyle(size, "minHeight");
  const [current, setCurrent] = useControllableState<SelectValue>({
    value: value as SelectValue | undefined,
    defaultValue: (defaultValue ?? (multiple ? [] : "")) as SelectValue,
    onChange: (next) => onValueChange?.(next as V),
  });
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();
  const baseId = useId();
  const listId = `${baseId}-listbox`;
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const isPortal = popup === "portal";
  // 引用必须稳定：定位 effect 依赖它，换成内联函数会让每次渲染都重新测量
  const resolveWidth = useCallback(
    ({ trigger }: { trigger: DOMRect }) =>
      isPortal ? Math.max(matchTriggerWidth ? trigger.width : 192, 160) : trigger.width,
    [isPortal, matchTriggerWidth],
  );
  const panelPosition = useAnchoredPanel({
    open,
    triggerRef,
    panelRef,
    width: resolveWidth,
    gap: isPortal ? 6 : 4,
    edge: isPortal ? 12 : 4,
    naturalHeight: isPortal ? 320 : 256,
    maxHeightCap: isPortal ? 320 : 256,
    // 选项会随搜索变短变长，用内容高度判断翻转、恒定给出高度上限
    flipThreshold: "content",
    maxHeightMode: "cap",
    // 上翻时贴住触发器上边，避免面板高度变化时整体上下跳
    anchor: "bottom",
    placement,
    boundary: isPortal ? "dialog" : "clipping",
    minUsableHeight: isPortal ? 120 : 0,
  });
  // 关闭后定位会立即清空；退场动画还要再播 80ms，保留最后一次位置避免节点被藏掉
  const lastPositionRef = useRef<typeof panelPosition>(undefined);
  if (panelPosition) lastPositionRef.current = panelPosition;
  const shownPosition = panelPosition ?? lastPositionRef.current;
  // 上翻时面板贴触发器上边，此时应由下往上进
  const flipped = shownPosition?.side === "top";

  const values = multiple
    ? Array.isArray(current)
      ? current
      : []
    : [typeof current === "string" ? current : ""].filter(Boolean);
  const selected = options.filter((option) => values.includes(option.value));
  const filtered = query
    ? options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()))
    : options;

  useDismissOnOutside({
    enabled: open,
    keepRefs: [triggerRef, panelRef],
    onDismiss: () => setOpen(false),
  });

  useEffect(() => {
    if (open) {
      setActiveIndex(filtered.findIndex((option) => values.includes(option.value)));
      if (searchable) window.setTimeout(() => searchRef.current?.focus(), 0);
    } else {
      setQuery("");
    }
    // filtered 由 query 派生，打开时只取当前快照
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, searchable]);

  function commit(index: number) {
    const option = filtered[index];
    if (!option || option.disabled) return;
    if (multiple) {
      const next = values.includes(option.value)
        ? values.filter((item) => item !== option.value)
        : [...values, option.value];
      setCurrent(next);
      return;
    }
    setCurrent(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function move(step: number) {
    if (!filtered.length) return;
    let next = activeIndex;
    for (let count = 0; count < filtered.length; count += 1) {
      next = (next + step + filtered.length) % filtered.length;
      if (!filtered[next]?.disabled) break;
    }
    setActiveIndex(next);
  }

  function clear() {
    setCurrent(multiple ? [] : "");
  }

  function close(refocus = false) {
    setOpen(false);
    if (refocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }

  const hasValue = multiple ? values.length > 0 : Boolean(values[0]);
  const summary = multiple
    ? selected.length
      ? selected.map((option) => option.label).join("、")
      : placeholder
    : (selected[0]?.label ?? placeholder);

  const panel = (
    <motion.div
      ref={panelRef}
      id={listId}
      role="listbox"
      aria-label={label}
      aria-multiselectable={multiple || undefined}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: flipped ? 4 : -4, scale: 0.98 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      exit={
        reduce
          ? { opacity: 0, transition: REDUCED_FADE }
          : {
              opacity: 0,
              scale: 0.98,
              pointerEvents: "none",
              transition: EASE_IN_FAST,
            }
      }
      transition={reduce ? REDUCED_FADE : SPRING_POP}
      style={
        isPortal
          ? {
              position: "fixed",
              left: shownPosition?.left ?? 0,
              top: shownPosition?.top,
              bottom: shownPosition?.bottom,
              width: shownPosition?.width,
              maxHeight: shownPosition?.maxHeight,
              visibility: shownPosition ? "visible" : "hidden",
              transformOrigin: flipped ? "bottom center" : "top center",
            }
          : {
              maxHeight: shownPosition?.maxHeight,
              transformOrigin: flipped ? "bottom center" : "top center",
            }
      }
      className={cn(
        "overflow-y-auto [scrollbar-gutter:stable]",
        isPortal
          ? "z-[var(--star-z-overlay)]"
          : cn(
              "absolute left-0 z-[var(--star-z-popover)] w-full min-w-full",
              flipped ? "bottom-full mb-1" : "top-full mt-1",
            ),
        "rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-1",
        "shadow-[var(--star-shadow-pop)]",
      )}
      data-popup={popup}
      data-star-scroll=""
      data-star-select-panel=""
    >
      {searchable ? (
        <input
          ref={searchRef}
          value={query}
          aria-label="搜索选项"
          placeholder="搜索…"
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") move(1);
            if (event.key === "ArrowUp") move(-1);
            if (event.key === "Enter") commit(activeIndex);
            if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              close(true);
            }
          }}
          className="mb-1 w-full rounded-[var(--star-radius-xs)] border border-[var(--star-border)] bg-[var(--star-surface)] px-2 py-1.5 text-sm outline-none focus:border-[var(--star-primary)]"
        />
      ) : null}
      {filtered.length === 0 ? (
        <p className="px-2 py-3 text-center text-xs text-[var(--star-fg-3)]">无匹配选项</p>
      ) : null}
      {filtered.map((option, index) => {
        const isSelected = values.includes(option.value);
        return (
          <div
            key={option.value}
            id={`${listId}-option-${index}`}
            role="option"
            data-star-select-option=""
            data-selected={String(isSelected)}
            aria-selected={isSelected}
            aria-disabled={option.disabled || undefined}
            data-active={index === activeIndex ? "true" : undefined}
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => commit(index)}
            className={cn(
              "flex cursor-pointer items-center justify-between gap-2 rounded-[var(--star-radius-sm)] px-2.5 py-1.5 text-sm",
              "text-[var(--star-fg-2)] transition-colors duration-[var(--star-duration-fast)]",
              "hover:bg-[var(--star-surface-2)] data-[active=true]:bg-[var(--star-surface-2)] data-[active=true]:text-[var(--star-fg)]",
              option.disabled && "pointer-events-none opacity-40",
              isSelected && "text-[var(--star-fg)]",
            )}
          >
            <span className="truncate">{option.label}</span>
            {isSelected ? (
              <CheckGlyph
                className="size-3.5 shrink-0 text-[var(--star-primary)]"
                strokeWidth={2}
              />
            ) : null}
          </div>
        );
      })}
    </motion.div>
  );

  return (
    <div
      data-star-select=""
      data-select-root=""
      className={cn("relative flex w-full min-w-0 flex-col gap-1", className)}
    >
      <div
        ref={triggerRef}
        role="combobox"
        data-star-select-trigger=""
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? listId : undefined}
        // 焦点留在触发器上，靠 activedescendant 让读屏知道高亮的是哪一项
        aria-activedescendant={
          open && activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined
        }
        aria-disabled={disabled || undefined}
        aria-invalid={status === "error" || undefined}
        data-status={status}
        data-size={String(size)}
        data-star-motion=""
        onClick={() => !disabled && setOpen((state) => !state)}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            if (!open) setOpen(true);
            else move(event.key === "ArrowDown" ? 1 : -1);
          }
          if (event.key === "Escape" && open) {
            // 只收起 Select，别让原生 dialog 的 Esc 关闭动作一起触发
            event.preventDefault();
            event.stopPropagation();
            close();
          }
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (open) commit(activeIndex);
            else setOpen(true);
          }
          if (event.key === "Backspace" && multiple && values.length) {
            setCurrent(values.slice(0, -1));
          }
        }}
        className={cn(
          "flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[var(--star-radius-sm)] border",
          "bg-[var(--star-surface)] text-[var(--star-fg)]",
          "transition-[border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
          "hover:border-[var(--star-fg-3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          disabled && "cursor-not-allowed opacity-50",
          SIZE_CLASS[presetSize],
          STATUS_BORDER[status],
        )}
        style={sizeStyle}
      >
        <span
          className={cn(
            "flex min-w-0 flex-1 items-center gap-1",
            multiple && "flex-wrap",
          )}
        >
          {multiple && selected.length ? (
            selected.map((option) => (
              <span
                key={option.value}
                className="inline-flex max-w-full min-w-0 items-center gap-1 rounded-[var(--star-radius-xs)] bg-[var(--star-primary-soft)] px-1.5 py-0.5 text-xs text-[var(--star-primary)]"
              >
                <span className="min-w-0 truncate">{option.label}</span>
                <span
                  role="button"
                  tabIndex={disabled ? -1 : 0}
                  aria-label={`移除 ${option.label}`}
                  className="inline-flex size-4 shrink-0 items-center justify-center rounded-full text-[var(--star-primary)] transition-colors hover:bg-[var(--star-primary)]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    // 触发器把 Enter/空格当作「确认选中」，chip 上要拦下来只删自己
                    event.preventDefault();
                    event.stopPropagation();
                    setCurrent(values.filter((item) => item !== option.value));
                  }}
                  onClick={(event) => {
                    event.stopPropagation();
                    setCurrent(values.filter((item) => item !== option.value));
                  }}
                >
                  ×
                </span>
              </span>
            ))
          ) : (
            <span className={cn("min-w-0 truncate", !hasValue && "text-[var(--star-fg-3)]")}>
              {summary}
            </span>
          )}
        </span>
        <span className="flex shrink-0 items-center gap-1">
          {clearable && hasValue ? (
            <span
              role="button"
              tabIndex={0}
              aria-label="清除"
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
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
            className={cn(
              "size-4 text-[var(--star-fg-3)] transition-transform duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
              open && "rotate-180",
            )}
          >
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      {isPortal ? (
        <ScopedPortal container={portalContainer}>
          <AnimatePresence>{open && shownPosition ? panel : null}</AnimatePresence>
        </ScopedPortal>
      ) : (
        <AnimatePresence>{open && shownPosition ? panel : null}</AnimatePresence>
      )}
    </div>
  );
}

"use client";

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { customSizeStyle } from "../../lib/control-size";

/** 分段选项 */
export interface SegmentedOption {
  /** 选项值 */
  value: string;
  /** 展示文案 */
  label: ReactNode;
  /** 前置图标 */
  icon?: ReactNode;
  /** 是否禁用 */
  disabled?: boolean;
  /** 原生 title，用于补充说明 */
  title?: string;
}

/** 分段控件属性 */
export interface SegmentedProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** 选项列表 */
  options: SegmentedOption[];
  /** 受控值 */
  value?: string;
  /** 非受控初始值，默认取第一个可用选项 */
  defaultValue?: string;
  /** 选中值变化回调 */
  onValueChange?: (value: string) => void;
  /** 尺寸，默认 md；传数字按 px 高度自定义 */
  size?: "sm" | "md" | "lg" | number;
  /** 撑满容器，各选项等分 */
  block?: boolean;
  /**
   * 选项多时换行排成多行网格（每行至少两项），标签完整展示不截断，默认 false 单行。
   * 换行模式关闭滑块动画——绝对定位的滑块只能描述单行位置。
   */
  wrap?: boolean;
  /** 整体禁用 */
  disabled?: boolean;
  /** 选中块滑动动画，默认 true */
  animated?: boolean;
}

const SIZE_CLASS = {
  sm: "h-[var(--star-control-h-sm)] px-2.5 text-xs",
  md: "h-[var(--star-control-h-md)] px-3 text-sm",
  lg: "h-[var(--star-control-h-lg)] px-4 text-base",
} as const;

/**
 * 分段控件
 * 单行互斥选择，语义是 radiogroup：方向键在可用选项间移动并立即选中，
 * Home / End 跳到首尾。选中块用绝对定位的滑块承接，尺寸变化会重新测量。
 * @param props 选项、当前值、尺寸与回调
 * @returns 分段控件
 */
export function Segmented({
  options,
  value,
  defaultValue,
  onValueChange,
  size = "md",
  block = false,
  wrap = false,
  disabled = false,
  animated = true,
  className,
  onKeyDown,
  ...props
}: SegmentedProps) {
  const presetSize = typeof size === "number" ? "md" : size;
  const sizeStyle = customSizeStyle(size);
  const firstEnabled = options.find((option) => !option.disabled)?.value ?? "";
  const [current, setCurrent] = useControllableState({
    value,
    defaultValue: defaultValue ?? firstEnabled,
    onChange: onValueChange,
  });

  const listRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const measure = useCallback(() => {
    const index = options.findIndex((option) => option.value === current);
    const target = buttonRefs.current[index];
    if (!target) return;
    setIndicator({ left: target.offsetLeft, width: target.offsetWidth });
  }, [current, options]);

  useLayoutEffect(() => {
    measure();
  }, [measure, size, block]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [measure]);

  function move(from: number, direction: 1 | -1) {
    if (!options.length) return;
    let next = from;
    for (let step = 0; step < options.length; step += 1) {
      next = (next + direction + options.length) % options.length;
      if (!options[next]?.disabled) break;
    }
    const target = options[next];
    if (!target || target.disabled) return;
    setCurrent(target.value);
    buttonRefs.current[next]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || disabled) return;
    const index = options.findIndex((option) => option.value === current);
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      move(index, -1);
    } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      move(index, 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      move(-1, 1);
    } else if (event.key === "End") {
      event.preventDefault();
      move(0, -1);
    }
  }

  const active = !disabled;

  return (
    <div
      ref={listRef}
      role="radiogroup"
      aria-disabled={disabled || undefined}
      data-star-segmented=""
      data-star-motion=""
      data-size={size}
      data-block={String(block)}
      className={cn(
        "relative inline-flex items-center gap-1 rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-1",
        block ? "flex w-full" : "max-w-full",
        wrap && "flex-wrap",
        disabled && "opacity-60",
        className,
      )}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {animated && !wrap ? (
        <span
          aria-hidden="true"
          data-star-segmented-indicator=""
          className={cn(
            "pointer-events-none absolute bottom-1 top-1 rounded-[var(--star-radius-sm)]",
            "bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
            "transition-[left,width,opacity] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
            indicator.width === 0 && "opacity-0",
          )}
          style={{ left: indicator.left, width: indicator.width }}
        />
      ) : null}

      {options.map((option, index) => {
        const selected = option.value === current;
        const itemDisabled = disabled || option.disabled;
        return (
          <button
            key={option.value}
            ref={(node) => {
              buttonRefs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={itemDisabled}
            title={option.title}
            tabIndex={active && selected && !itemDisabled ? 0 : -1}
            data-value={option.value}
            data-active={String(selected)}
            onClick={() => setCurrent(option.value)}
            className={cn(
              "relative z-10 inline-flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap",
              "rounded-[var(--star-radius-sm)] font-medium",
              "transition-colors duration-[var(--star-duration-fast)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
              "disabled:cursor-not-allowed disabled:text-[var(--star-fg-3)]",
              SIZE_CLASS[presetSize],
              block && !wrap && "flex-1",
              // 换行模式：每行至少两项，标签可折行完整展示
              wrap && "min-w-[calc(50%-0.25rem)] flex-1 whitespace-normal",
              selected
                ? "text-[var(--star-fg)]"
                : "text-[var(--star-fg-2)] hover:text-[var(--star-fg)]",
              !animated && selected && "bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
            )}
            style={sizeStyle}
          >
            {option.icon ? (
              <span aria-hidden="true" className="grid shrink-0 place-items-center [&>svg]:size-4">
                {option.icon}
              </span>
            ) : null}
            <span className={wrap ? "wrap-break-word" : "truncate"}>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

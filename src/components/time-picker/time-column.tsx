"use client";

import { useLayoutEffect, useRef } from "react";
import { cn } from "../../lib/cn";
import { pad } from "../../lib/pad";

/** 时间列内部属性 */
export interface TimeColumnProps {
  /** 列名，同时作为无障碍分组名称 */
  label: string;
  /** 可选值 */
  values: number[];
  /** 当前值 */
  value: number;
  /** 选中回调 */
  onChange: (value: number) => void;
  /** 单项高度 */
  itemHeight: number;
  /** 列可视高度 */
  columnHeight: number;
  /** 是否循环滚动，默认 false */
  infinite?: boolean;
}

const PADDING = 4;

/**
 * 时间列
 * 原生滚动，不接管滚轮；`infinite` 时渲染三份相同列表，滚动跨段后整体平移一份，
 * 因为内容完全重复，平移不会产生视觉跳变。
 * @param props 值域、当前值、尺寸与循环开关
 * @returns 可滚动的时间列
 */
export function TimeColumn({
  label,
  values,
  value,
  onChange,
  itemHeight,
  columnHeight,
  infinite = false,
}: TimeColumnProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const count = values.length;
  // 一屏装得下时循环没有意义，避免上下两段同时露出造成重影
  const looping = infinite && count > 1 && count * itemHeight > columnHeight;
  const copies = looping ? 3 : 1;

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const index = Math.max(0, values.indexOf(value));
    const copy = looping ? 1 : 0;
    const target =
      PADDING +
      (copy * count + index) * itemHeight -
      (list.clientHeight - itemHeight) / 2;
    list.scrollTop = Math.max(0, target);
  }, [value, values, itemHeight, count, looping]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || !looping) return;
    const setHeight = count * itemHeight;

    function handleScroll() {
      const node = listRef.current;
      if (!node) return;
      const top = node.scrollTop;
      const minTop = setHeight * 0.5;
      const maxTop = setHeight * 2.5 - node.clientHeight;
      if (top < minTop) {
        node.scrollTop = top + setHeight;
      } else if (top > maxTop) {
        node.scrollTop = top - setHeight;
      }
    }

    list.addEventListener("scroll", handleScroll, { passive: true });
    return () => list.removeEventListener("scroll", handleScroll);
  }, [looping, count, itemHeight]);

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1" role="group" aria-label={label}>
      <p className="text-center text-star-2xs font-medium uppercase tracking-[0.14em] text-[var(--star-fg-3)]">
        {label}
      </p>
      <div
        ref={listRef}
        data-star-scroll=""
        data-time-column=""
        data-star-motion=""
        data-time-infinite={String(looping)}
        className="overflow-y-auto rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-1"
        style={{ height: columnHeight }}
      >
        {Array.from({ length: count * copies }, (_, index) => {
          const copy = Math.floor(index / count);
          const item = values[index % count];
          const accessible = copy === (looping ? 1 : 0);
          return (
            <button
              key={`${copy}-${item}`}
              type="button"
              data-time-value={accessible ? item : undefined}
              aria-pressed={accessible ? value === item : undefined}
              aria-hidden={accessible ? undefined : true}
              tabIndex={accessible ? undefined : -1}
              onClick={() => onChange(item)}
              style={{ height: itemHeight }}
              className={cn(
                "flex w-full items-center justify-center rounded-[var(--star-radius-sm)] text-sm tabular-nums",
                "transition-[background-color,color,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                value === item
                  ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                  : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface)] hover:text-[var(--star-fg)]",
              )}
            >
              {pad(item)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

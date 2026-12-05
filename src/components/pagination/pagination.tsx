"use client";

import { useId } from "react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";

/** 页码项：数字或省略号 */
export type PaginationItem = number | "ellipsis";

/**
 * 生成页码序列：首尾常驻，当前页左右各留 `siblings` 个，中间断开处用省略号。
 * @param current 当前页（1 起）
 * @param totalPages 总页数
 * @param siblings 当前页两侧保留的页数，默认 1
 * @returns 页码序列
 */
export function buildPaginationItems(
  current: number,
  totalPages: number,
  siblings = 1,
): PaginationItem[] {
  if (totalPages <= 0) return [];
  const total = Math.max(1, totalPages);
  const page = Math.min(Math.max(1, current), total);
  const first = 1;
  const last = total;
  const start = Math.max(first + 1, page - siblings);
  const end = Math.min(last - 1, page + siblings);

  const items: PaginationItem[] = [first];
  if (start > first + 1) items.push("ellipsis");
  for (let index = start; index <= end; index += 1) items.push(index);
  if (end < last - 1) items.push("ellipsis");
  if (last !== first) items.push(last);

  return items;
}

/** 分页属性 */
export interface PaginationProps {
  /** 总条数 */
  total: number;
  /** 每页条数，默认 10 */
  pageSize?: number;
  /** 受控页码（1 起） */
  page?: number;
  /** 非受控初始页码，默认 1 */
  defaultPage?: number;
  /** 页码变化回调 */
  onPageChange?: (page: number) => void;
  /** 当前页两侧保留的页数，默认 1 */
  siblings?: number;
  /** 是否显示上一页 / 下一页，默认 true */
  showPrevNext?: boolean;
  /** 紧凑模式：只显示上一页 / 页码 / 下一页 */
  compact?: boolean;
  className?: string;
}

const BUTTON_BASE =
  "inline-flex h-9 min-w-9 touch-manipulation items-center justify-center rounded-[var(--star-radius-sm)] px-2 text-sm tabular-nums transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]";

/**
 * 分页
 * 页码按「首尾常驻 + 当前页左右 siblings 个」生成，断开处用省略号；
 * 当前页用 `aria-current="page"`，上一页 / 下一页在到头时禁用。
 * @param props 总条数、每页条数、受控值与回调
 * @returns 分页导航
 */
export function Pagination({
  total,
  pageSize = 10,
  page,
  defaultPage = 1,
  onPageChange,
  siblings = 1,
  showPrevNext = true,
  compact = false,
  className,
}: PaginationProps) {
  const [current, setCurrent] = useControllableState({
    value: page,
    defaultValue: defaultPage,
    onChange: onPageChange,
  });
  const baseId = useId();
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, current), totalPages);
  const items = buildPaginationItems(safePage, totalPages, siblings);

  function go(next: number) {
    const target = Math.min(Math.max(1, next), totalPages);
    if (target !== safePage) setCurrent(target);
  }

  return (
    <nav aria-label="分页" className={cn("flex items-center gap-1", className)}>
      {showPrevNext ? (
        <button
          type="button"
          aria-label="上一页"
          disabled={safePage <= 1}
          onClick={() => go(safePage - 1)}
          className={cn(
            BUTTON_BASE,
            "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
            "disabled:pointer-events-none disabled:opacity-40",
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
            className="size-4"
          >
            <path d="m14 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : null}

      {items.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`${baseId}-gap-${index}`}
            aria-hidden="true"
            className="inline-flex h-9 w-6 items-center justify-center text-sm text-[var(--star-fg-3)]"
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-label={`第 ${item} 页`}
            aria-current={item === safePage ? "page" : undefined}
            onClick={() => go(item)}
            className={cn(
              BUTTON_BASE,
              item === safePage
                ? "bg-[var(--star-primary)] font-medium text-[var(--star-primary-fg)]"
                : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
            )}
          >
            {item}
          </button>
        ),
      )}

      {showPrevNext ? (
        <button
          type="button"
          aria-label="下一页"
          disabled={safePage >= totalPages}
          onClick={() => go(safePage + 1)}
          className={cn(
            BUTTON_BASE,
            "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
            "disabled:pointer-events-none disabled:opacity-40",
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
            className="size-4"
          >
            <path d="m10 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : null}

      {!compact && total > 0 ? (
        <span className="ml-2 text-xs tabular-nums text-[var(--star-fg-3)]">
          共 {total} 条
        </span>
      ) : null}
    </nav>
  );
}

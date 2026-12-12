"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { clamp } from "../../lib/math";
import { Input } from "../input";
import { Select } from "../select";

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
  const page = clamp(current, 1, total);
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
  /** 直接指定总页数；提供时优先于 total / pageSize 的换算 */
  totalPages?: number;
  /** 非受控初始页码，默认 1 */
  defaultPage?: number;
  /** 页码变化回调 */
  onPageChange?: (page: number) => void;
  /** 链接形态：提供后页码与上一页 / 下一页渲染为 `<a href>`（无 JS 可用、可被爬虫抓取），不再响应 onPageChange */
  hrefBuilder?: (page: number) => string;
  /** 当前页两侧保留的页数，默认 1 */
  siblings?: number;
  /** 是否显示上一页 / 下一页，默认 true */
  showPrevNext?: boolean;
  /** 紧凑模式：只显示上一页 / 页码 / 下一页 */
  compact?: boolean;
  /** 显示「每页 N 条」选择器 */
  showPageSize?: boolean;
  /** 每页条数候选，默认 10 / 20 / 50 */
  pageSizeOptions?: number[];
  /** 每页条数变化回调 */
  onPageSizeChange?: (pageSize: number) => void;
  /** 显示「跳至 N 页」输入 */
  showJumper?: boolean;
  /** 简洁模式：上一页 / 当前页 / 下一页 */
  simple?: boolean;
  /** 只有一页时隐藏 */
  hideOnSinglePage?: boolean;
  /** 对齐 */
  align?: "left" | "center" | "right";
  /** 追加到根节点的类名 */
  className?: string;
}

const BUTTON_BASE =
  "inline-flex h-9 max-sm:h-11 max-sm:min-w-11 touch-manipulation items-center justify-center rounded-[var(--star-radius-sm)] px-2 text-sm tabular-nums transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]";

/**
 * 分页
 * 页码按「首尾常驻 + 当前页左右 siblings 个」生成，断开处用省略号；当前页 `aria-current="page"`。
 * 可选的「每页 N 条」与「跳至 N 页」放在右侧：切换每页条数会回到第 1 页，跳页越界会被夹到合法范围。
 * @param props 总条数、每页条数、受控值与回调
 * @returns 分页导航
 */
export function Pagination({
  total,
  pageSize = 10,
  page,
  totalPages: totalPagesProp,
  defaultPage = 1,
  onPageChange,
  hrefBuilder,
  siblings = 1,
  showPrevNext = true,
  compact = false,
  showPageSize = false,
  pageSizeOptions = [10, 20, 50],
  onPageSizeChange,
  showJumper = false,
  simple = false,
  hideOnSinglePage = false,
  align = "left",
  className,
}: PaginationProps) {
  const [current, setCurrent] = useControllableState({
    value: page,
    defaultValue: defaultPage,
    onChange: onPageChange,
  });
  const [internalSize, setInternalSize] = useState(pageSize);
  const [jumpValue, setJumpValue] = useState("");
  const baseId = useId();
  const activePageSize = onPageSizeChange ? pageSize : internalSize;
  const totalPages = Math.max(1, totalPagesProp ?? Math.ceil(total / activePageSize));
  const safePage = clamp(current, 1, totalPages);
  const items = buildPaginationItems(safePage, totalPages, siblings);
  /** 链接形态：页码与前后页渲染 `<a>`，交给浏览器 / 框架路由完整跳转 */
  const linkMode = typeof hrefBuilder === "function";
  const prevHref = linkMode && safePage > 1 ? hrefBuilder(safePage - 1) : undefined;
  const nextHref = linkMode && safePage < totalPages ? hrefBuilder(safePage + 1) : undefined;
  const navHoverClass =
    "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]";
  const navDisabledClass = "pointer-events-none opacity-40 text-[var(--star-fg-2)]";
  const itemClass = (isActive: boolean) =>
    isActive
      ? "relative font-medium text-[var(--star-primary-fg)]"
      : navHoverClass;

  /**
   * 当前页高亮块的位移与宽度。
   * 未测量前 `ready` 为假、整块透明，避免首帧从左上角滑进来。
   */
  const pageListRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ x: 0, w: 0, ready: false });

  const measurePill = useCallback(() => {
    const node = pageListRef.current;
    const active = node?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active) return;
    setPill({ x: active.offsetLeft, w: active.offsetWidth, ready: true });
  }, []);

  // 页码变化、号码位数变化（1 → 10）都会改变按钮宽度，需要重量一次
  useLayoutEffect(() => {
    measurePill();
  }, [measurePill, safePage, totalPages, siblings, compact]);

  useEffect(() => {
    window.addEventListener("resize", measurePill);
    return () => window.removeEventListener("resize", measurePill);
  }, [measurePill]);

  if (hideOnSinglePage && totalPages <= 1) return null;
  function go(next: number) {
    const target = clamp(next, 1, totalPages);
    if (target !== safePage) setCurrent(target);
  }

  function changePageSize(next: string) {
    const size = Number(next);
    if (!Number.isFinite(size) || size <= 0) return;
    if (!onPageSizeChange) setInternalSize(size);
    onPageSizeChange?.(size);
    // 换页大小后原有的页码没有意义，回到第 1 页
    setCurrent(1);
  }

  function jump() {
    const parsed = Number(jumpValue);
    if (Number.isFinite(parsed)) go(parsed);
    setJumpValue("");
  }

  return (
    <nav
      aria-label="分页"
      data-star-pagination=""
      data-simple={String(simple)}
      className={cn(
        "flex flex-wrap items-center gap-1",
        align === "center" && "justify-center",
        align === "right" && "justify-end",
        className,
      )}
    >
      {showPrevNext ? (
        prevHref ? (
          <a
            href={prevHref}
            aria-label="上一页"
            className={cn(BUTTON_BASE, navHoverClass)}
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
          </a>
        ) : (
          <button
            type="button"
            aria-label="上一页"
            disabled={safePage <= 1}
            onClick={() => go(safePage - 1)}
            className={cn(BUTTON_BASE, safePage > 1 ? navHoverClass : navDisabledClass)}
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
        )
      ) : null}

      {simple ? (
        <span className="inline-flex h-9 items-center gap-1 px-2 text-sm tabular-nums text-[var(--star-fg-2)]">
          <span className="font-medium text-[var(--star-fg)]">{safePage}</span>
          <span className="text-[var(--star-fg-3)]">/</span>
          <span>{totalPages}</span>
        </span>
      ) : (
        <div ref={pageListRef} className="relative flex items-center gap-1">
          <span
            aria-hidden="true"
            data-star-pagination-pill=""
            className={cn(
              "pointer-events-none absolute top-0 h-9 rounded-[var(--star-radius-sm)] bg-[var(--star-primary)]",
              "transition-[transform,width] duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
              !pill.ready && "opacity-0",
            )}
            style={{ transform: `translateX(${pill.x}px)`, width: pill.w }}
          />
          {items.map((item, index) =>
            item === "ellipsis" ? (
              <span
                key={`${baseId}-gap-${index}`}
                aria-hidden="true"
                className="inline-flex h-9 w-6 items-center justify-center text-sm text-[var(--star-fg-3)]"
              >
                …
              </span>
            ) : linkMode ? (
              <a
                key={item}
                href={hrefBuilder(item)}
                aria-label={`第 ${item} 页`}
                aria-current={item === safePage ? "page" : undefined}
                className={cn(BUTTON_BASE, itemClass(item === safePage))}
              >
                {item}
              </a>
            ) : (
              <button
                key={item}
                type="button"
                aria-label={`第 ${item} 页`}
                aria-current={item === safePage ? "page" : undefined}
                onClick={() => go(item)}
                className={cn(BUTTON_BASE, itemClass(item === safePage))}
              >
                {item}
              </button>
            ),
          )}
        </div>
      )}

      {showPrevNext ? (
        nextHref ? (
          <a
            href={nextHref}
            aria-label="下一页"
            className={cn(BUTTON_BASE, navHoverClass)}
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
          </a>
        ) : (
          <button
            type="button"
            aria-label="下一页"
            disabled={safePage >= totalPages}
            onClick={() => go(safePage + 1)}
            className={cn(BUTTON_BASE, safePage < totalPages ? navHoverClass : navDisabledClass)}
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
        )
      ) : null}

      {!compact && !simple && total > 0 ? (
        <span className="ml-2 text-xs tabular-nums text-[var(--star-fg-3)]">共 {total} 条</span>
      ) : null}

      {showPageSize ? (
        <span className="ml-2 flex items-center gap-1.5 text-xs text-[var(--star-fg-3)]">
          每页
          <Select
            size="sm"
            label="每页条数"
            options={pageSizeOptions.map((size) => ({ value: String(size), label: String(size) }))}
            value={String(activePageSize)}
            onValueChange={changePageSize}
            className="[&>button]:min-w-16"
          />
          条
        </span>
      ) : null}

      {showJumper ? (
        <span className="ml-2 flex items-center gap-1.5 text-xs text-[var(--star-fg-3)]">
          跳至
          <Input
            size="sm"
            inputMode="numeric"
            aria-label="跳至页码"
            value={jumpValue}
            onChange={(event) => setJumpValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") jump();
            }}
            className="h-8 w-14 px-2 text-center"
          />
          页
        </span>
      ) : null}
    </nav>
  );
}

"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { isCustomSize } from "../../lib/control-size";
import { clamp } from "../../lib/math";
import { Input } from "../input";
import { Select } from "../select";

/** 页码项：数字或省略号 */
export type PaginationItem = number | "ellipsis";

/** 分页尺寸：预设档位或任意 px（页码按钮边长） */
export type PaginationSize = "sm" | "md" | "lg" | number;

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
  /** 尺寸：预设档位或任意 px 边长，默认 md（36px） */
  size?: PaginationSize;
  /** 对齐 */
  align?: "left" | "center" | "right";
  /** 追加到根节点的类名 */
  className?: string;
}

const PRESET_SIZE = { sm: 32, md: 36, lg: 40 } as const;

const BUTTON_BASE =
  "inline-flex h-[var(--star-pagination-size)] min-w-[var(--star-pagination-size)] select-none touch-manipulation items-center justify-center rounded-[var(--star-radius-sm)] px-2 text-sm tabular-nums transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]";

/** 上一页 / 下一页：固定方形触控区，与页码按钮保持同一节奏 */
const ARROW_BUTTON_BASE = cn(BUTTON_BASE, "w-[var(--star-pagination-size)] px-0");

/** 预设档位在窄屏保底 44px 触控区；显式 px 尺寸完全尊重调用方 */
const TOUCH_CLASS = "max-sm:h-11 max-sm:min-w-11";
const TOUCH_ARROW_CLASS = "max-sm:w-11";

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
  size = "md",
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
  const preset = typeof size === "number" ? undefined : size;
  const sizePx = preset ? PRESET_SIZE[preset] : isCustomSize(size) ? size : PRESET_SIZE.md;
  const rootStyle = { "--star-pagination-size": `${sizePx}px` } as CSSProperties;
  const touchClass = preset ? TOUCH_CLASS : "";
  const touchArrowClass = preset ? TOUCH_ARROW_CLASS : "";
  const textClass = sizePx <= 32 ? "text-xs" : sizePx >= 44 ? "text-base" : "text-sm";
  const iconPx = Math.max(14, Math.round(sizePx * 0.44));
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
  }, [measurePill, safePage, totalPages, siblings, compact, size]);

  useEffect(() => {
    const node = pageListRef.current;
    window.addEventListener("resize", measurePill);
    const observer =
      node && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measurePill) : null;
    if (node) observer?.observe(node);
    return () => {
      window.removeEventListener("resize", measurePill);
      observer?.disconnect();
    };
  }, [measurePill, simple]);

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
      data-star-motion=""
      data-size={String(size)}
      data-simple={String(simple)}
      style={rootStyle}
      className={cn(
        "flex flex-wrap items-center gap-x-1 gap-y-2",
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
            className={cn(ARROW_BUTTON_BASE, touchArrowClass, textClass, navHoverClass)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
              className="shrink-0"
              style={{ width: iconPx, height: iconPx }}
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
            className={cn(ARROW_BUTTON_BASE, touchArrowClass, textClass, safePage > 1 ? navHoverClass : navDisabledClass)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
              className="shrink-0"
              style={{ width: iconPx, height: iconPx }}
            >
              <path d="m14 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )
      ) : null}

      {simple ? (
        <span className={cn("inline-flex select-none items-center justify-center gap-1 px-2 tabular-nums text-[var(--star-fg-2)]", "h-[var(--star-pagination-size)]", touchClass, textClass)}>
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
              "pointer-events-none absolute top-0 rounded-[var(--star-radius-sm)] bg-[var(--star-primary)]",
              "h-[var(--star-pagination-size)]",
              touchClass && "max-sm:h-11",
              // 页码已统一为方形，宽度只在换尺寸时变化，不必每帧参与过渡
              "transition-transform duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
              !pill.ready && "opacity-0",
            )}
            style={{ transform: `translateX(${pill.x}px)`, width: pill.w }}
          />
          {items.map((item, index) =>
            item === "ellipsis" ? (
              <span
                key={`${baseId}-gap-${index}`}
                aria-hidden="true"
                className={cn(
                  "inline-flex shrink-0 select-none items-center justify-center text-[var(--star-fg-3)]",
                  "h-[var(--star-pagination-size)] w-[var(--star-pagination-size)]",
                  touchClass,
                  touchArrowClass,
                  textClass,
                )}
              >
                …
              </span>
            ) : linkMode ? (
              <a
                key={item}
                href={hrefBuilder(item)}
                aria-label={`第 ${item} 页`}
                aria-current={item === safePage ? "page" : undefined}
                className={cn(BUTTON_BASE, touchClass, textClass, itemClass(item === safePage))}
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
                className={cn(BUTTON_BASE, touchClass, textClass, itemClass(item === safePage))}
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
            className={cn(ARROW_BUTTON_BASE, touchArrowClass, textClass, navHoverClass)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
              className="shrink-0"
              style={{ width: iconPx, height: iconPx }}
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
            className={cn(ARROW_BUTTON_BASE, touchArrowClass, textClass, safePage < totalPages ? navHoverClass : navDisabledClass)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
              className="shrink-0"
              style={{ width: iconPx, height: iconPx }}
            >
              <path d="m10 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )
      ) : null}

      {!compact && !simple && total > 0 ? (
        <span className="ml-2 whitespace-nowrap text-xs tabular-nums text-[var(--star-fg-3)]">
          共 {total} 条
        </span>
      ) : null}

      {showPageSize ? (
        <span className="ml-2 flex items-center gap-1.5 whitespace-nowrap text-xs text-[var(--star-fg-3)]">
          每页
          <Select
            size={sizePx}
            label="每页条数"
            options={pageSizeOptions.map((size) => ({ value: String(size), label: String(size) }))}
            value={String(activePageSize)}
            onValueChange={changePageSize}
            className="[&>[data-star-select-trigger]]:min-w-16"
          />
          条
        </span>
      ) : null}

      {showJumper ? (
        <span className="ml-2 flex items-center gap-1.5 whitespace-nowrap text-xs text-[var(--star-fg-3)]">
          跳至
          <Input
            size={sizePx}
            inputMode="numeric"
            aria-label="跳至页码"
            value={jumpValue}
            onChange={(event) => setJumpValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") jump();
            }}
            className="w-14 px-2 text-center"
          />
          页
        </span>
      ) : null}
    </nav>
  );
}

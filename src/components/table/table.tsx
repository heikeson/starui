"use client";

import { useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";
import { Pagination } from "../pagination";
import { Checkbox } from "../checkbox";
import { Input } from "../input";
import { cn } from "../../lib/cn";
import { DURATION, EXIT_MARGIN } from "../../lib/motion";

/** 行收起动画走 --star-duration-fast，等待时长在动画之后再加一帧余量 */
const COLLAPSE_EXIT_MS = DURATION.fast + EXIT_MARGIN;

/** 列定义 */
export interface TableColumn<T> {
  /** 列标识 */
  key: string;
  /** 表头 */
  title: ReactNode;
  /** 对齐，默认 left */
  align?: "left" | "center" | "right";
  /** 列宽，如 `12rem` / `30%` */
  width?: string;
  /** 可排序 */
  sortable?: boolean;
  /** 自定义排序；不传时按 row[key] 字符串比较 */
  sorter?: (a: T, b: T) => number;
  /** 单元格渲染；不传则取 row[key] */
  render?: (row: T, index: number) => ReactNode;
}

/** 表格分页配置 */
export interface TablePagination {
  /** 每页条数，默认 10 */
  pageSize?: number;
  /** 受控页码 */
  page?: number;
  /** 页码变化回调 */
  onPageChange?: (page: number) => void;
  /** 服务端总条数；传入后按它计算总页数 */
  total?: number;
  /**
   * 服务端分页：`dataSource` 已是当前页数据，组件不再切片。
   * 默认 false，保持既有的客户端分页行为。
   */
  manual?: boolean;
}

/** 行选择配置 */
export interface TableRowSelection<T> {
  selectedRowKeys?: Array<string | number>;
  defaultSelectedRowKeys?: Array<string | number>;
  onChange?: (keys: Array<string | number>, rows: T[]) => void;
  getCheckboxProps?: (row: T) => { disabled?: boolean };
}

/** 展开行配置 */
export interface TableExpandable<T> {
  expandedRowRender: (row: T, index: number) => ReactNode;
  expandedRowKeys?: Array<string | number>;
  defaultExpandedRowKeys?: Array<string | number>;
  onExpandedChange?: (keys: Array<string | number>, row: T) => void;
  rowExpandable?: (row: T) => boolean;
}

/** 表格属性 */
export interface TableProps<T> {
  /** 列 */
  columns: TableColumn<T>[];
  /** 数据 */
  dataSource: T[];
  /** 行 key，默认取下标 */
  rowKey?: (row: T, index: number) => string | number;
  /** 客户端分页，传 false 关闭，默认 false */
  pagination?: false | TablePagination;
  /** 加载态 */
  loading?: boolean;
  /** 空数据占位 */
  empty?: ReactNode;
  /** 尺寸，默认 md */
  size?: "sm" | "md" | "lg";
  /** 斑马纹 */
  striped?: boolean;
  /** 行进场动画：新增 / 首次渲染的行淡入并上浮 4px，默认关 */
  rowMotion?: boolean;
  /** 显示纵向边框 */
  bordered?: boolean;
  /** 表头吸顶 */
  stickyHeader?: boolean;
  /** 表体最大高度，超出后在表格内部滚动（配合 stickyHeader 使用） */
  maxHeight?: string;
  /** 行选择 */
  rowSelection?: TableRowSelection<T>;
  /** 全局开启可排序列 */
  sortable?: boolean;
  /** 展开行 */
  expandable?: TableExpandable<T>;
  /** 工具栏内容，渲染在表格上方 */
  toolbar?: ReactNode;
  /** 显示内置搜索框 */
  searchable?: boolean;
  /** 搜索框占位文案，默认「搜索…」 */
  searchPlaceholder?: string;
  /** 受控搜索词 */
  searchValue?: string;
  /** 非受控初始搜索词 */
  defaultSearchValue?: string;
  /** 搜索词变化回调 */
  onSearchChange?: (value: string) => void;
  /** 自定义行过滤；不传时按行内字符串 / 数字字段包含匹配 */
  filterRow?: (row: T, query: string) => boolean;
  /** 追加到表格根节点的类名 */
  className?: string;
}

/**
 * 默认行过滤：把行内字符串与数字字段拼起来做包含匹配。
 * @param row 行数据
 * @param query 搜索词
 * @returns 是否匹配
 */
function defaultRowFilter<T>(row: T, query: string): boolean {
  const needle = query.toLowerCase();
  return Object.values(row as Record<string, unknown>).some((value) =>
    typeof value === "string" || typeof value === "number"
      ? String(value).toLowerCase().includes(needle)
      : false,
  );
}

const ALIGN_CLASS = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

const CELL_PAD = {
  sm: "px-2.5 py-1.5",
  md: "px-4 py-2.5",
  lg: "px-5 py-3.5",
} as const;

const CONTROL_CELL = "w-10 text-center align-middle";

type SortState = { key: string; direction: "asc" | "desc" } | null;

/**
 * 表格
 * 支持尺寸、斑马纹、边框、吸顶表头、行选择、排序与展开行；分页仍走客户端切片。
 * @param props 列、数据、选择与排序配置
 * @returns 表格元素
 */
export function Table<T>({
  columns,
  dataSource,
  rowKey,
  pagination = false,
  loading = false,
  empty = "暂无数据",
  size = "md",
  striped = false,
  rowMotion = false,
  bordered = false,
  stickyHeader = false,
  maxHeight,
  rowSelection,
  sortable = false,
  expandable,
  toolbar,
  searchable = false,
  searchPlaceholder = "搜索…",
  searchValue,
  defaultSearchValue = "",
  onSearchChange,
  filterRow,
  className,
}: TableProps<T>) {
  const paginationOptions = pagination === false ? undefined : pagination;
  const pageSize = paginationOptions
    ? (paginationOptions.pageSize ?? 10)
    : Math.max(dataSource.length, 1);
  const [internalPage, setInternalPage] = useState(1);
  const [internalSearch, setInternalSearch] = useState(defaultSearchValue);
  const [sort, setSort] = useState<SortState>(null);
  const [internalSelected, setInternalSelected] = useState<Array<string | number>>(
    rowSelection?.defaultSelectedRowKeys ?? [],
  );
  const [internalExpanded, setInternalExpanded] = useState<Array<string | number>>(
    expandable?.defaultExpandedRowKeys ?? [],
  );
  const page = pagination && pagination.page ? pagination.page : internalPage;
  const searchText = searchValue ?? internalSearch;
  // 大表输入时让过滤晚一拍，保持键入即时；搜索结果条数用 deferred 值保持一致
  const deferredSearch = useDeferredValue(searchText);
  const searching = deferredSearch !== searchText;
  const filtered = useMemo(() => {
    const query = deferredSearch.trim();
    // 服务端分页时搜索由调用方完成，组件不再二次过滤当前页
    if (!searchable || !query || paginationOptions?.manual) return dataSource;
    const matcher = filterRow ?? defaultRowFilter;
    return dataSource.filter((row) => matcher(row, query));
  }, [dataSource, deferredSearch, filterRow, paginationOptions?.manual, searchable]);
  const totalRows = paginationOptions?.total ?? filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  const safePage = Math.min(page, totalPages);

  const keyOf = (row: T, index: number): string | number => rowKey?.(row, index) ?? index;
  const selectedKeys = rowSelection?.selectedRowKeys ?? internalSelected;
  const selectedSet = new Set(selectedKeys);
  const expandedKeys = expandable?.expandedRowKeys ?? internalExpanded;
  const expandedSet = new Set(expandedKeys);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const column = columns.find((item) => item.key === sort.key);
    if (!column) return filtered;
    const factor = sort.direction === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      if (column.sorter) return column.sorter(a, b) * factor;
      const left = String((a as Record<string, unknown>)[column.key] ?? "");
      const right = String((b as Record<string, unknown>)[column.key] ?? "");
      return left.localeCompare(right, "zh-CN") * factor;
    });
  }, [columns, filtered, sort]);

  const rows = paginationOptions && !paginationOptions.manual
    ? sorted.slice((safePage - 1) * pageSize, safePage * pageSize)
    : sorted;

  function changeSearch(next: string) {
    if (searchValue === undefined) setInternalSearch(next);
    onSearchChange?.(next);
    if (pagination && pagination.page === undefined) setInternalPage(1);
  }

  function changePage(next: number) {
    if (pagination && pagination.page === undefined) setInternalPage(next);
    if (pagination) pagination.onPageChange?.(next);
  }

  function toggleSort(column: TableColumn<T>) {
    if (!(sortable || column.sortable)) return;
    setSort((current) => {
      if (!current || current.key !== column.key) return { key: column.key, direction: "asc" };
      return current.direction === "asc" ? { key: column.key, direction: "desc" } : null;
    });
  }

  function toggleSelect(row: T, index: number, checked: boolean) {
    const key = keyOf(row, index);
    const next = checked
      ? Array.from(new Set([...selectedKeys, key]))
      : selectedKeys.filter((item) => item !== key);
    if (!rowSelection?.selectedRowKeys) setInternalSelected(next);
    const selectedRows = dataSource.filter((item, itemIndex) => next.includes(keyOf(item, itemIndex)));
    rowSelection?.onChange?.(next, selectedRows);
  }

  function toggleExpand(row: T, index: number) {
    const key = keyOf(row, index);
    const next = expandedSet.has(key)
      ? expandedKeys.filter((item) => item !== key)
      : [...expandedKeys, key];
    if (!expandable?.expandedRowKeys) setInternalExpanded(next);
    expandable?.onExpandedChange?.(next, row);
  }

  const pageRows = rows;
  const selectableRows = rowSelection
    ? pageRows.filter((row) => !rowSelection.getCheckboxProps?.(row)?.disabled)
    : [];
  const allSelected = selectableRows.length > 0 && selectableRows.every((row) => {
    const index = dataSource.indexOf(row);
    return selectedSet.has(keyOf(row, index));
  });
  const someSelected = selectableRows.some((row) => {
    const index = dataSource.indexOf(row);
    return selectedSet.has(keyOf(row, index));
  });

  const colSpan = columns.length + (rowSelection ? 1 : 0) + (expandable ? 1 : 0);
  const emptyContent =
    searchable && deferredSearch.trim() && filtered.length === 0 ? "没有匹配的结果" : empty;

  return (
    <div
      data-star-table=""
      data-size={size}
      data-striped={String(striped)}
      data-bordered={String(bordered)}
      data-searching={searching ? "true" : undefined}
      data-row-motion={rowMotion ? "true" : undefined}
      data-star-scroll=""
      className={cn("flex min-w-0 flex-col gap-1", className)}
    >
      {toolbar || searchable ? (
        <div
          data-star-table-toolbar=""
          className="flex flex-wrap items-center gap-2 pb-1"
        >
          {searchable ? (
            <Input
              type="search"
              value={searchText}
              placeholder={searchPlaceholder}
              aria-label="搜索表格"
              aria-busy={searching || undefined}
              onChange={(event) => changeSearch(event.target.value)}
              className="h-9 w-full sm:w-64"
            />
          ) : null}
          {toolbar ? (
            <div className="flex flex-wrap items-center gap-2">{toolbar}</div>
          ) : null}
          <span
            data-star-table-result-count=""
            aria-live="polite"
            className="ml-auto text-xs text-[var(--star-fg-3)]"
          >
            {searching ? "检索中…" : `${totalRows} 条`}
          </span>
        </div>
      ) : null}
      <div
        data-star-scroll=""
        data-star-table-scroll=""
        className="min-w-0 overflow-auto"
        style={maxHeight ? { maxHeight } : undefined}
      >
        <table
          data-star-table-element=""
          aria-busy={searching || loading || undefined}
          className={cn(
            "w-full min-w-max border-collapse",
            size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm",
          )}
        >
          <thead
            data-star-table-head=""
            className={cn(stickyHeader && "sticky top-0 z-[var(--star-z-sticky)] bg-[var(--star-surface)]")}
          >
            <tr>
              {rowSelection ? (
                  <th
                    data-star-table-check=""
                  scope="col"
                  className={cn(
                    CELL_PAD[size],
                    CONTROL_CELL,
                    bordered && "border border-[var(--star-border)]",
                  )}
                >
                  <Checkbox
                    aria-label="全选"
                    checked={allSelected}
                    indeterminate={!allSelected && someSelected}
                    onChange={(event) => {
                      const checked = event.target.checked;
                      const next = checked
                        ? Array.from(new Set([
                            ...selectedKeys,
                            ...selectableRows.map((row) => keyOf(row, dataSource.indexOf(row))),
                          ]))
                        : selectedKeys.filter(
                            (key) =>
                              !selectableRows.some(
                                (row) => keyOf(row, dataSource.indexOf(row)) === key,
                              ),
                          );
                      if (!rowSelection.selectedRowKeys) setInternalSelected(next);
                      const selectedRows = dataSource.filter((item, index) =>
                        next.includes(keyOf(item, index)),
                      );
                      rowSelection.onChange?.(next, selectedRows);
                    }}
                  />
                </th>
              ) : null}
              {expandable ? (
                <th
                  data-star-table-expand=""
                  scope="col"
                  className={cn(
                    CELL_PAD[size],
                    CONTROL_CELL,
                    bordered && "border border-[var(--star-border)]",
                  )}
                />
              ) : null}
              {columns.map((column) => {
                const activeSort = sort?.key === column.key ? sort.direction : undefined;
                const canSort = sortable || column.sortable;
                return (
                  <th
                    key={column.key}
                    data-star-table-th=""
                    scope="col"
                    style={{ width: column.width }}
                    aria-sort={activeSort === "asc" ? "ascending" : activeSort === "desc" ? "descending" : undefined}
                    className={cn(
                      "border-b border-dashed border-[var(--star-border)]",
                      CELL_PAD[size],
                      "text-xs font-semibold uppercase tracking-[0.08em] text-[var(--star-fg-3)]",
                      ALIGN_CLASS[column.align ?? "left"],
                      bordered && "border border-[var(--star-border)]",
                    )}
                  >
                    {canSort ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(column)}
                        className="inline-flex items-center gap-1 rounded-[var(--star-radius-xs)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                      >
                        {column.title}
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                          data-star-motion=""
                          data-star-sort-icon=""
                          className={cn(
                            "size-3.5 shrink-0 transition-[rotate,scale,opacity] duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
                            activeSort ? "scale-100 opacity-100" : "scale-90 opacity-45",
                            activeSort === "desc" ? "rotate-180" : "rotate-0",
                          )}
                        >
                          <path d="m7 14 5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    ) : (
                      column.title
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody
            data-star-table-body=""
            className={cn(
              "transition-opacity duration-[var(--star-duration)]",
              loading && "pointer-events-none opacity-50",
            )}
            aria-busy={loading || undefined}
          >
            {rows.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="px-4 py-10 text-center text-xs text-[var(--star-fg-3)]">
                  {emptyContent}
                </td>
              </tr>
            ) : (
              rows.map((row, rowIndex) => {
                const sourceIndex = dataSource.indexOf(row);
                const key = keyOf(row, sourceIndex);
                const expanded = expandedSet.has(key);
                const selected = selectedSet.has(key);
                const canExpand = expandable ? (expandable.rowExpandable?.(row) ?? true) : false;
                return (
                  <TableRowGroup key={key}>
                    <tr
                      data-star-table-row=""
                      data-state={selected ? "selected" : undefined}
                      className={cn(
                        "border-b border-dashed border-[var(--star-border)]",
                        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
                        "hover:bg-[var(--star-surface-2)]",
                        selected
                          ? "bg-[var(--star-primary-soft)]/70 hover:bg-[var(--star-primary-soft)]"
                          : striped && rowIndex % 2 === 1 && "bg-[var(--star-surface-2)]/45",
                      )}
                    >
                      {rowSelection ? (
                        <td
                          data-star-table-check=""
                          className={cn(
                            CELL_PAD[size],
                            CONTROL_CELL,
                            bordered && "border border-[var(--star-border)]",
                          )}
                        >
                          <Checkbox
                            aria-label={`选择第 ${sourceIndex + 1} 行`}
                            checked={selectedSet.has(key)}
                            disabled={rowSelection.getCheckboxProps?.(row)?.disabled}
                            onChange={(event) => toggleSelect(row, sourceIndex, event.target.checked)}
                          />
                        </td>
                      ) : null}
                      {expandable ? (
                        <td
                          data-star-table-expand=""
                          className={cn(
                            CELL_PAD[size],
                            CONTROL_CELL,
                            bordered && "border border-[var(--star-border)]",
                          )}
                        >
                          {canExpand ? (
                            <button
                              type="button"
                              aria-label={expanded ? "收起行" : "展开行"}
                              aria-expanded={expanded}
                              onClick={() => toggleExpand(row, sourceIndex)}
                              className="inline-flex size-6 items-center justify-center rounded-[var(--star-radius-xs)] text-[var(--star-fg-3)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                            >
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                aria-hidden="true"
                                data-star-motion=""
                                className={cn(
                                  "size-3.5 transition-transform duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
                                  expanded && "rotate-90",
                                )}
                              >
                                <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </button>
                          ) : null}
                        </td>
                      ) : null}
                      {columns.map((column) => (
                        <td
                          key={column.key}
                          data-star-table-td=""
                          className={cn(
                            CELL_PAD[size],
                            "text-[var(--star-fg-2)]",
                            ALIGN_CLASS[column.align ?? "left"],
                            bordered && "border border-[var(--star-border)]",
                          )}
                        >
                          {column.render
                            ? column.render(row, sourceIndex)
                            : ((row as Record<string, unknown>)[column.key] as ReactNode)}
                        </td>
                      ))}
                    </tr>
                    {expandable ? (
                      <TableExpandRow open={expanded} colSpan={colSpan}>
                        {expandable.expandedRowRender(row, sourceIndex)}
                      </TableExpandRow>
                    ) : null}
                  </TableRowGroup>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {pagination && totalRows > pageSize ? (
        <div className="flex justify-end pt-1">
          <Pagination
            total={totalRows}
            pageSize={pageSize}
            page={safePage}
            onPageChange={changePage}
            compact
          />
        </div>
      ) : null}
    </div>
  );
}

function TableRowGroup({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

interface TableExpandRowProps {
  open: boolean;
  colSpan: number;
  children: ReactNode;
}

/**
 * 展开行
 * 表格行本身不能稳定地做高度动画，于是把内容放进 grid 行里：
 * 0fr → 1fr 过渡高度，退场结束再把整行卸载；关闭期间内容立即可访问性隐藏。
 */
function TableExpandRow({ open, colSpan, children }: TableExpandRowProps) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      // 双 rAF：先让 0fr 的初始帧真正绘制出来，下一帧再切 1fr 才有过渡
      let innerFrame = 0;
      const frame = window.requestAnimationFrame(() => {
        innerFrame = window.requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        window.cancelAnimationFrame(frame);
        window.cancelAnimationFrame(innerFrame);
      };
    }

    setVisible(false);
    if (!mounted) return;
    const timer = window.setTimeout(() => setMounted(false), COLLAPSE_EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [mounted, open]);

  if (!mounted) return null;

  return (
    <tr
      data-star-table-expand-row=""
      data-state={visible ? "open" : "closed"}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "border-b border-dashed border-[var(--star-border)]",
        !visible && "border-transparent",
      )}
    >
      <td colSpan={colSpan} className="p-0">
        <div
          data-star-motion=""
          className={cn(
            "grid transition-[grid-template-rows,opacity] ease-[var(--star-ease-out)]",
            visible
              ? "grid-rows-[1fr] opacity-100 duration-[var(--star-duration)]"
              : "grid-rows-[0fr] opacity-0 duration-[var(--star-duration-fast)]",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="bg-[var(--star-surface-2)]/35 px-4 py-3">{children}</div>
          </div>
        </div>
      </td>
    </tr>
  );
}

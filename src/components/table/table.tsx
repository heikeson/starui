"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Pagination } from "../pagination";
import { Checkbox } from "../checkbox";
import { cn } from "../../lib/cn";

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
  className?: string;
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
  bordered = false,
  stickyHeader = false,
  maxHeight,
  rowSelection,
  sortable = false,
  expandable,
  className,
}: TableProps<T>) {
  const pageSize = pagination ? (pagination.pageSize ?? 10) : Math.max(dataSource.length, 1);
  const [internalPage, setInternalPage] = useState(1);
  const [sort, setSort] = useState<SortState>(null);
  const [internalSelected, setInternalSelected] = useState<Array<string | number>>(
    rowSelection?.defaultSelectedRowKeys ?? [],
  );
  const [internalExpanded, setInternalExpanded] = useState<Array<string | number>>(
    expandable?.defaultExpandedRowKeys ?? [],
  );
  const page = pagination && pagination.page ? pagination.page : internalPage;
  const totalPages = Math.max(1, Math.ceil(dataSource.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const keyOf = (row: T, index: number): string | number => rowKey?.(row, index) ?? index;
  const selectedKeys = rowSelection?.selectedRowKeys ?? internalSelected;
  const selectedSet = new Set(selectedKeys);
  const expandedKeys = expandable?.expandedRowKeys ?? internalExpanded;
  const expandedSet = new Set(expandedKeys);

  const sorted = useMemo(() => {
    if (!sort) return dataSource;
    const column = columns.find((item) => item.key === sort.key);
    if (!column) return dataSource;
    const factor = sort.direction === "asc" ? 1 : -1;
    return [...dataSource].sort((a, b) => {
      if (column.sorter) return column.sorter(a, b) * factor;
      const left = String((a as Record<string, unknown>)[column.key] ?? "");
      const right = String((b as Record<string, unknown>)[column.key] ?? "");
      return left.localeCompare(right, "zh-CN") * factor;
    });
  }, [columns, dataSource, sort]);

  const rows = pagination
    ? sorted.slice((safePage - 1) * pageSize, safePage * pageSize)
    : sorted;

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

  return (
    <div
      data-size={size}
      data-striped={String(striped)}
      data-bordered={String(bordered)}
      data-star-scroll=""
      className={cn("flex flex-col gap-1", className)}
    >
      <div
        data-star-scroll=""
        data-star-table-scroll=""
        className="overflow-auto overscroll-contain"
        style={maxHeight ? { maxHeight } : undefined}
      >
        <table
          className={cn(
            "w-full border-collapse",
            size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm",
          )}
        >
          <thead className={cn(stickyHeader && "sticky top-0 z-10 bg-[var(--star-surface)]")}>
            <tr>
              {rowSelection ? (
                <th scope="col" className={cn(CELL_PAD[size], "w-10", bordered && "border border-[var(--star-border)]")}>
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
              {expandable ? <th scope="col" className={cn(CELL_PAD[size], "w-10")} /> : null}
              {columns.map((column) => {
                const activeSort = sort?.key === column.key ? sort.direction : undefined;
                const canSort = sortable || column.sortable;
                return (
                  <th
                    key={column.key}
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
                        className="inline-flex items-center gap-1 rounded-[4px] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                      >
                        {column.title}
                        <span aria-hidden="true" className="text-[9px]">
                          {activeSort === "asc" ? "▲" : activeSort === "desc" ? "▼" : "↕"}
                        </span>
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
            className={cn(
              "transition-opacity duration-[var(--star-duration)]",
              loading && "pointer-events-none opacity-50",
            )}
            aria-busy={loading || undefined}
          >
            {rows.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="px-4 py-10 text-center text-xs text-[var(--star-fg-3)]">
                  {empty}
                </td>
              </tr>
            ) : (
              rows.map((row, rowIndex) => {
                const sourceIndex = dataSource.indexOf(row);
                const key = keyOf(row, sourceIndex);
                const expanded = expandedSet.has(key);
                const canExpand = expandable ? (expandable.rowExpandable?.(row) ?? true) : false;
                return (
                  <TableRowGroup key={key}>
                    <tr
                      className={cn(
                        "border-b border-dashed border-[var(--star-border)]",
                        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
                        "hover:bg-[var(--star-surface-2)]",
                        striped && rowIndex % 2 === 1 && "bg-[var(--star-surface-2)]/45",
                      )}
                    >
                      {rowSelection ? (
                        <td className={cn(CELL_PAD[size], bordered && "border border-[var(--star-border)]")}>
                          <Checkbox
                            aria-label={`选择第 ${sourceIndex + 1} 行`}
                            checked={selectedSet.has(key)}
                            disabled={rowSelection.getCheckboxProps?.(row)?.disabled}
                            onChange={(event) => toggleSelect(row, sourceIndex, event.target.checked)}
                          />
                        </td>
                      ) : null}
                      {expandable ? (
                        <td className={cn(CELL_PAD[size], bordered && "border border-[var(--star-border)]")}>
                          {canExpand ? (
                            <button
                              type="button"
                              aria-label={expanded ? "收起行" : "展开行"}
                              aria-expanded={expanded}
                              onClick={() => toggleExpand(row, sourceIndex)}
                              className="inline-flex size-6 items-center justify-center rounded-[4px] text-[var(--star-fg-3)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                            >
                              <span className={cn("transition-transform", expanded && "rotate-90")}>›</span>
                            </button>
                          ) : null}
                        </td>
                      ) : null}
                      {columns.map((column) => (
                        <td
                          key={column.key}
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
                    {expanded && expandable ? (
                      <tr className="border-b border-dashed border-[var(--star-border)]">
                        <td colSpan={colSpan} className="bg-[var(--star-surface-2)]/35 px-4 py-3">
                          {expandable.expandedRowRender(row, sourceIndex)}
                        </td>
                      </tr>
                    ) : null}
                  </TableRowGroup>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {pagination && dataSource.length > pageSize ? (
        <div className="flex justify-end pt-1">
          <Pagination
            total={dataSource.length}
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

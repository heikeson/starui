"use client";

import { useState, type ReactNode } from "react";
import { Pagination } from "../pagination";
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
  /** 加载态：内容降透明并禁止交互 */
  loading?: boolean;
  /** 空数据占位 */
  empty?: ReactNode;
  className?: string;
}

const ALIGN_CLASS = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

/**
 * 表格
 * 走「虚线分行 + 实心 hover」这套轻量语言：不画外框、不做竖线，
 * 行与行之间用虚线隔开，指针经过整行铺一层浅底，长表格更容易横向扫读。
 * `pagination` 为客户端分页，与 Pagination 共用同一套页码逻辑。
 * @param props 列、数据、行 key 与分页配置
 * @returns 表格元素
 */
export function Table<T>({
  columns,
  dataSource,
  rowKey,
  pagination = false,
  loading = false,
  empty = "暂无数据",
  className,
}: TableProps<T>) {
  const pageSize = pagination ? (pagination.pageSize ?? 10) : Math.max(dataSource.length, 1);
  const [internalPage, setInternalPage] = useState(1);
  const page = pagination && pagination.page ? pagination.page : internalPage;
  const totalPages = Math.max(1, Math.ceil(dataSource.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const rows = pagination
    ? dataSource.slice((safePage - 1) * pageSize, safePage * pageSize)
    : dataSource;

  function changePage(next: number) {
    if (pagination && pagination.page === undefined) setInternalPage(next);
    if (pagination) pagination.onPageChange?.(next);
  }

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div data-star-scroll="" className="overflow-x-auto overscroll-contain">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  style={{ width: column.width }}
                  className={cn(
                    "border-b border-dashed border-[var(--star-border)] px-4 py-2.5",
                    "text-xs font-semibold uppercase tracking-[0.08em] text-[var(--star-fg-3)]",
                    ALIGN_CLASS[column.align ?? "left"],
                  )}
                >
                  {column.title}
                </th>
              ))}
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
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-xs text-[var(--star-fg-3)]"
                >
                  {empty}
                </td>
              </tr>
            ) : (
              rows.map((row, index) => (
                <tr
                  key={rowKey ? rowKey(row, index) : index}
                  className={cn(
                    "border-b border-dashed border-[var(--star-border)]",
                    "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
                    "hover:bg-[var(--star-surface-2)]",
                    index % 2 === 1 && "bg-[var(--star-surface-2)]/40",
                  )}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        "px-4 py-2.5 text-[var(--star-fg-2)]",
                        ALIGN_CLASS[column.align ?? "left"],
                      )}
                    >
                      {column.render
                        ? column.render(row, index)
                        : ((row as Record<string, unknown>)[column.key] as ReactNode)}
                    </td>
                  ))}
                </tr>
              ))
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

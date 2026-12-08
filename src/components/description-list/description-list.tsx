import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 单条键值 */
export interface DescriptionItem {
  /** 键名 */
  label: ReactNode;
  /** 值 */
  value: ReactNode;
  /** 前置图标 */
  icon?: ReactNode;
  /** 跨列数，默认 1 */
  span?: 1 | 2 | 3;
}

/** 键值表属性 */
export interface DescriptionListProps
  extends Omit<HTMLAttributes<HTMLDListElement>, "children"> {
  /** 键值条目 */
  items: DescriptionItem[];
  /** 列数，默认 1；窄屏自动回落单列 */
  columns?: 1 | 2 | 3;
  /** 版式：标签在上或与值同排，默认 horizontal */
  layout?: "horizontal" | "vertical";
  /** 显示分隔线，默认 false */
  bordered?: boolean;
  /** 尺寸，默认 md */
  size?: "sm" | "md";
  /** 值是否使用等宽数字，适合金额 / 时间，默认 false */
  tabular?: boolean;
}

const COLUMNS_CLASS = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
} as const;

const SPAN_CLASS = {
  1: "",
  2: "sm:col-span-2",
  3: "sm:col-span-2 lg:col-span-3",
} as const;

const PAD_CLASS = { sm: "gap-x-4 gap-y-2.5", md: "gap-x-6 gap-y-3.5" } as const;

/**
 * 键值表
 * 用 dl / dt / dd 承载语义，纵向是「标签在上」，横向是「标签定宽在左」；
 * 列数变大时窄屏自动回落单列，不会把长值挤成一行省略号。
 * @param props 条目、列数、版式与分隔线
 * @returns 定义列表
 */
export function DescriptionList({
  items,
  columns = 1,
  layout = "horizontal",
  bordered = false,
  size = "md",
  tabular = false,
  className,
  ...props
}: DescriptionListProps) {
  return (
    <dl
      data-star-description-list=""
      data-layout={layout}
      data-size={size}
      className={cn(
        "grid w-full",
        COLUMNS_CLASS[columns],
        PAD_CLASS[size],
        bordered &&
          (columns === 1
            ? "divide-y divide-[var(--star-border)]"
            : "[&>div]:border-b [&>div]:border-[var(--star-border)]"),
        className,
      )}
      {...props}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className={cn(
            "min-w-0",
            SPAN_CLASS[item.span ?? 1],
            layout === "horizontal"
              ? "flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3"
              : "flex flex-col gap-1",
            bordered && "py-2.5",
          )}
        >
          <dt
            className={cn(
              "flex shrink-0 items-center gap-1.5 text-[var(--star-fg-3)]",
              size === "sm" ? "text-[11px]" : "text-xs",
              layout === "horizontal" && "sm:w-[7.5rem]",
            )}
          >
            {item.icon ? (
              <span aria-hidden="true" className="grid place-items-center [&>svg]:size-3.5">
                {item.icon}
              </span>
            ) : null}
            {item.label}
          </dt>
          <dd
            className={cn(
              "min-w-0 break-words text-[var(--star-fg)]",
              size === "sm" ? "text-xs" : "text-sm",
              tabular && "tabular-nums",
            )}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

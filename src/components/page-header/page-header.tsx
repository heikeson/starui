"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 标题尺寸 */
export type PageHeaderSize = "sm" | "md" | "lg";

/** 页头属性 */
export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** 主标题 */
  title: ReactNode;
  /** 标题层级，默认 h1 */
  headingLevel?: 1 | 2 | 3;
  /** 标题上方小字 */
  eyebrow?: ReactNode;
  /** 标题上方的路径导航槽位 */
  breadcrumbs?: ReactNode;
  /** 补充说明 */
  description?: ReactNode;
  /** 右侧操作区 */
  actions?: ReactNode;
  /** 标题下方元信息槽位 */
  meta?: ReactNode;
  /** 尺寸，默认 md */
  size?: PageHeaderSize;
  /** 对齐方式，默认 left */
  align?: "left" | "center";
  /** 吸顶并保留模糊背景 */
  sticky?: boolean;
  /** 底部分隔线，默认 false */
  bordered?: boolean;
}

const TITLE_CLASS: Record<PageHeaderSize, string> = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)]",
};

/**
 * 页面头部
 * 把路径、眉题、标题、说明、元信息与操作区收成一套统一版式；
 * 内容仍可继续用 children 追加在 meta 之后。
 * @param props 标题、说明、操作区与布局选项
 * @returns header 元素
 */
export function PageHeader({
  className,
  title,
  headingLevel = 1,
  eyebrow,
  breadcrumbs,
  description,
  actions,
  meta,
  size = "md",
  align = "left",
  sticky = false,
  bordered = false,
  children,
  ...props
}: PageHeaderProps) {
  const Heading = `h${headingLevel}` as "h1" | "h2" | "h3";

  return (
    <header
      data-star-page-header=""
      data-size={size}
      data-align={align}
      className={cn(
        "flex w-full flex-col gap-3 text-[var(--star-fg)]",
        sticky &&
          "sticky top-0 z-[var(--star-z-sticky)] border-b border-[var(--star-border)] bg-[color-mix(in_oklab,var(--star-bg)_88%,transparent)] px-1 py-3 backdrop-blur-[12px]",
        bordered && "border-b border-[var(--star-border)] pb-4",
        align === "center" && "items-center text-center",
        className,
      )}
      {...props}
    >
      {breadcrumbs ? (
        <div
          data-star-page-header-breadcrumbs=""
          className="min-w-0 text-xs text-[var(--star-fg-3)]"
        >
          {breadcrumbs}
        </div>
      ) : null}

      <div
        data-star-page-header-row=""
        className={cn(
          "flex w-full flex-col gap-3",
          align === "center"
            ? "items-center"
            : "items-stretch sm:flex-row sm:items-start sm:justify-between",
        )}
      >
        <div
          data-star-page-header-main=""
          className={cn("min-w-0", align === "center" && "max-w-3xl text-center")}
        >
          {eyebrow ? (
            <div
              data-star-page-header-eyebrow=""
              className="mb-1.5 text-star-xs font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]"
            >
              {eyebrow}
            </div>
          ) : null}
          <Heading
            data-star-page-header-title=""
            className={cn(
              "break-words font-semibold leading-tight tracking-[-0.02em] text-[var(--star-fg)]",
              TITLE_CLASS[size],
            )}
          >
            {title}
          </Heading>
          {description ? (
            <p
              data-star-page-header-description=""
              className="mt-2 max-w-2xl break-words text-sm leading-relaxed text-[var(--star-fg-2)]"
            >
              {description}
            </p>
          ) : null}
        </div>
        {actions ? (
          <div
            data-star-page-header-actions=""
            className="flex shrink-0 flex-wrap items-center gap-2"
          >
            {actions}
          </div>
        ) : null}
      </div>

      {meta ? (
        <div
          data-star-page-header-meta=""
          className="flex flex-wrap items-center gap-2 text-xs text-[var(--star-fg-3)]"
        >
          {meta}
        </div>
      ) : null}
      {children}
    </header>
  );
}

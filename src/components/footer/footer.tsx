import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { isSafeHref } from "../../lib/url";

/** 页脚变体 */
export type FooterVariant = "simple" | "columns" | "social";

/** 页脚链接 */
export interface FooterLink {
  label: ReactNode;
  href?: string;
  onClick?: () => void;
}

/** 页脚列 */
export interface FooterColumn {
  title: ReactNode;
  links: FooterLink[];
}

/** 页脚属性 */
export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /** 版式，默认 simple */
  variant?: FooterVariant;
  /** 顶部与列之间显示分隔线，默认 true */
  divider?: boolean;
  /** 版权文案 */
  copyright?: ReactNode;
  /** 简单变体的链接 */
  links?: FooterLink[];
  /** 多列变体的列 */
  columns?: FooterColumn[];
  /** 社交链接 / 图标槽位 */
  social?: ReactNode;
  /** 品牌或说明槽位 */
  brand?: ReactNode;
}

function LinkList({ links }: { links: FooterLink[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--star-fg-2)]">
      {links.map((link, index) => (
        <li key={`${index}-${String(link.label)}`}>
          {link.href && isSafeHref(link.href) ? (
            <a
              href={link.href}
              className="rounded-[var(--star-radius-xs)] transition-colors hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              {link.label}
            </a>
          ) : (
            <button
              type="button"
              onClick={link.onClick}
              className="rounded-[var(--star-radius-xs)] transition-colors hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              {link.label}
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * 页脚
 * simple / columns / social 三种版式共用同一套令牌与分隔线。
 * @param props 版式、链接、列与槽位
 * @returns 页脚元素
 */
export function Footer({
  className,
  variant = "simple",
  divider = true,
  copyright,
  links = [],
  columns = [],
  social,
  brand,
  ...props
}: FooterProps) {
  return (
    <footer
      data-star-footer=""
      data-star-motion=""
      data-variant={variant}
      className={cn(
        "w-full bg-[var(--star-surface)] px-6 py-8 text-[var(--star-fg-2)]",
        divider && "border-t border-[var(--star-border)]",
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        {variant === "columns" ? (
          <div data-star-footer-columns="" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {brand ? <div className="max-w-xs text-sm leading-relaxed">{brand}</div> : null}
            {columns.map((column, index) => (
              <div key={index} className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--star-fg)]">
                  {column.title}
                </p>
                <LinkList links={column.links} />
              </div>
            ))}
          </div>
        ) : (
          <div
            data-star-footer-row=""
            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex flex-col gap-2">
              {brand}
              <LinkList links={links} />
            </div>
            {variant === "social" ? <div className="flex items-center gap-3">{social}</div> : null}
          </div>
        )}

        {copyright ? (
          <div
            className={cn(
              "pt-4 text-xs text-[var(--star-fg-3)]",
              divider && "border-t border-[var(--star-border)]",
            )}
          >
            {copyright}
          </div>
        ) : null}
      </div>
    </footer>
  );
}

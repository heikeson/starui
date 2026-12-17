"use client";

import {
  Children,
  createContext,
  useContext,
  type AnchorHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

interface BreadcrumbContextValue {
  maxItems?: number;
  size: "sm" | "md" | number;
}

const BreadcrumbContext = createContext<BreadcrumbContextValue>({ size: "md" });

/** 面包屑属性 */
export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** 最多显示项数，超出折叠为 … */
  maxItems?: number;
  /** 尺寸：预设档位或任意 px 字号 */
  size?: "sm" | "md" | number;
}

/**
 * 面包屑导航
 * @param props 原生 nav 属性、最大项数与尺寸
 * @returns nav 元素
 */
export function Breadcrumb({ className, maxItems, size = "md", style, ...props }: BreadcrumbProps) {
  return (
    <BreadcrumbContext.Provider value={{ maxItems, size }}>
      <nav
        aria-label="面包屑"
        data-star-breadcrumb=""
        data-star-motion=""
        data-size={String(size)}
        style={typeof size === "number" ? { fontSize: `${size}px`, ...style } : style}
        className={cn(className)}
        {...props}
      />
    </BreadcrumbContext.Provider>
  );
}

/** 面包屑列表属性 */
export type BreadcrumbListProps = HTMLAttributes<HTMLOListElement>;

/**
 * 面包屑列表
 * @param props 原生 ol 属性
 * @returns ol 元素
 */
export function BreadcrumbList({ className, children, ...props }: BreadcrumbListProps) {
  const { maxItems, size } = useContext(BreadcrumbContext);
  const items = Children.toArray(children);
  const shouldCollapse = Boolean(maxItems && maxItems > 2 && items.length > maxItems);
  const visible = shouldCollapse
    ? [...items.slice(0, maxItems! - 1), <BreadcrumbItem key="ellipsis"><BreadcrumbSeparator />…</BreadcrumbItem>, items[items.length - 1]]
    : items;

  return (
    <ol
      className={cn(
        "flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[var(--star-fg-3)]",
        size === "sm" ? "text-xs" : size === "md" ? "text-sm" : undefined,
        className,
      )}
      {...props}
    >
      {visible}
    </ol>
  );
}

/** 面包屑项属性 */
export type BreadcrumbItemProps = HTMLAttributes<HTMLLIElement>;

/**
 * 面包屑项
 * @param props 原生 li 属性
 * @returns li 元素
 */
export function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return <li className={cn("inline-flex items-center gap-1.5", className)} {...props} />;
}

/** 面包屑链接属性 */
export type BreadcrumbLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

/**
 * 面包屑链接
 * @param props 原生 a 属性
 * @returns a 元素
 */
export function BreadcrumbLink({ className, ...props }: BreadcrumbLinkProps) {
  return (
    <a
      className={cn(
        "transition-colors duration-[var(--star-duration)] hover:text-[var(--star-fg)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] rounded-[var(--star-radius-xs)]",
        className,
      )}
      {...props}
    />
  );
}

/** 面包屑当前页属性 */
export type BreadcrumbPageProps = HTMLAttributes<HTMLSpanElement>;

/**
 * 面包屑当前页
 * @param props 原生 span 属性
 * @returns span 元素
 */
export function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      aria-current="page"
      className={cn("font-medium text-[var(--star-fg)]", className)}
      {...props}
    />
  );
}

/** 面包屑分隔符属性 */
export interface BreadcrumbSeparatorProps extends HTMLAttributes<HTMLSpanElement> {
  /** 自定义分隔内容，默认斜杠 */
  children?: ReactNode;
}

/**
 * 面包屑分隔符
 * @param props 分隔内容与原生 span 属性
 * @returns span 元素
 */
export function BreadcrumbSeparator({ className, children = "/", ...props }: BreadcrumbSeparatorProps) {
  return (
    <span aria-hidden="true" className={cn("select-none text-[var(--star-border-strong)]", className)} {...props}>
      {children}
    </span>
  );
}

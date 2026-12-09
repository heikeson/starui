"use client";

import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

/** 侧栏位置 */
export type AppShellSidebarPlacement = "left" | "right";

/** 主内容宽度：预设或任意 CSS 长度 */
export type AppShellContentWidth =
  | "full"
  | "prose"
  | "content"
  | "wide"
  | (string & {});

/** 内容内边距阶梯 */
export type AppShellPadding = "none" | "sm" | "md" | "lg";

/** 窄容器下的侧栏排布：纵向堆叠，或折成可横向滚动的导航条 */
export type AppShellMobileSidebar = "stack" | "row";

const CONTENT_WIDTH: Record<"prose" | "content" | "wide", string> = {
  prose: "var(--star-content-prose)",
  content: "var(--star-content-width)",
  wide: "var(--star-content-wide)",
};

const PAD_CLASS: Record<AppShellPadding, string> = {
  none: "",
  sm: "px-3 py-3 sm:px-4 sm:py-4",
  md: "px-4 py-5 sm:px-6 sm:py-6",
  lg: "px-6 py-8 lg:px-10 lg:py-10",
};

/** 应用框架属性 */
export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** 顶栏槽位 */
  header?: ReactNode;
  /** 侧栏槽位；不传则不占列 */
  sidebar?: ReactNode;
  /** 页脚槽位 */
  footer?: ReactNode;
  /** 侧栏位置，默认 left */
  sidebarPlacement?: AppShellSidebarPlacement;
  /** 侧栏宽度，默认由 --star-shell-sidebar 决定 */
  sidebarWidth?: string;
  /** 顶栏高度，默认由 --star-shell-header 决定 */
  headerHeight?: string;
  /** 顶栏吸顶，默认 true */
  headerSticky?: boolean;
  /** 侧栏吸顶，默认 true */
  sidebarSticky?: boolean;
  /** 窄容器下的侧栏排布，默认 stack；导航型侧栏可用 row 折成顶部横条 */
  mobileSidebar?: AppShellMobileSidebar;
  /** 主内容最大宽度，默认 content */
  contentWidth?: AppShellContentWidth;
  /** 主内容内边距，默认 md */
  contentPadding?: AppShellPadding;
  /** 主内容额外类名 */
  contentClassName?: string;
  /** 侧栏额外类名 */
  sidebarClassName?: string;
  /** 页脚额外类名 */
  footerClassName?: string;
  /** 侧栏无障碍名称，默认「侧边导航」 */
  sidebarLabel?: string;
}

/**
 * 应用框架
 * 只负责 header / sidebar / content / footer 的骨架与吸顶，不接管导航或路由。
 * 尺寸通过 CSS 变量注入，所以可以直接嵌入预览舞台，也可以撑满应用视口。
 * @param props 槽位、侧栏位置、宽度与内边距
 * @returns 应用框架元素
 */
export const AppShell = forwardRef<HTMLDivElement, AppShellProps>(function AppShell(
  {
    className,
    header,
    sidebar,
    footer,
    sidebarPlacement = "left",
    sidebarWidth,
    headerHeight,
    headerSticky = true,
    sidebarSticky = true,
    mobileSidebar = "stack",
    contentWidth = "content",
    contentPadding = "md",
    contentClassName,
    sidebarClassName,
    footerClassName,
    sidebarLabel = "侧边导航",
    style,
    children,
    ...props
  },
  ref,
) {
  const contentMax =
    contentWidth === "full"
      ? "none"
      : CONTENT_WIDTH[contentWidth as keyof typeof CONTENT_WIDTH] ?? contentWidth;

  const shellStyle = {
    ...(sidebarWidth ? { "--star-shell-sidebar": sidebarWidth } : null),
    ...(headerHeight ? { "--star-shell-header": headerHeight } : null),
    ...style,
  } as CSSProperties;

  const sidebarNode = sidebar ? (
    <aside
      aria-label={sidebarLabel}
      data-star-app-shell-sidebar=""
      data-star-scroll=""
      className={cn(
        "w-[var(--star-shell-sidebar,16rem)] shrink-0 border-[var(--star-border)] bg-[var(--star-bg)]",
        sidebarPlacement === "left" ? "border-r" : "border-l",
        sidebarSticky &&
          cn(
            "sticky z-10 max-h-[calc(100dvh-var(--star-shell-offset,0px))] overflow-y-auto",
            header
              ? "top-[var(--star-shell-header,4rem)] [--star-shell-offset:var(--star-shell-header,4rem)]"
              : "top-0",
          ),
        sidebarClassName,
      )}
    >
      {sidebar}
    </aside>
  ) : null;

  const mainNode = (
    <main key="main" className="min-w-0 flex-1">
      <div
        style={{ maxWidth: contentMax }}
        className={cn("mx-auto w-full min-w-0", PAD_CLASS[contentPadding], contentClassName)}
      >
        {children}
      </div>
    </main>
  );

  return (
    <div
      ref={ref}
      data-star-app-shell=""
      data-mobile-sidebar={mobileSidebar}
      style={shellStyle}
      className={cn(
        "flex min-h-dvh w-full flex-col bg-[var(--star-bg)] text-[var(--star-fg)]",
        className,
      )}
      {...props}
    >
      {header ? (
        <header
          data-star-app-shell-header=""
          className={cn(
            "h-[var(--star-shell-header,4rem)] shrink-0 border-b border-[var(--star-border)]",
            headerSticky && "sticky top-0 z-[var(--star-z-sticky)]",
            "bg-[color-mix(in_oklab,var(--star-bg)_86%,transparent)] backdrop-blur-[12px]",
          )}
        >
          {header}
        </header>
      ) : null}

      <div data-star-app-shell-body="" className="flex min-h-0 flex-1">
        {sidebarPlacement === "left" ? sidebarNode : null}
        {mainNode}
        {sidebarPlacement === "right" ? sidebarNode : null}
      </div>

      {footer ? (
        <footer
          data-star-app-shell-footer=""
          className={cn(
            "shrink-0 border-t border-[var(--star-border)] bg-[var(--star-surface)]",
            footerClassName,
          )}
        >
          {footer}
        </footer>
      ) : null}
    </div>
  );
});

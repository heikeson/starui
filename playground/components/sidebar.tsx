import { memo, useEffect, useMemo, useState } from "react";
import { cn } from "@heikeson/starui";
import { useI18n } from "../i18n";
import { demoGroups, demos, groupHint, groupLabel, type DemoEntry } from "../registry";

interface SidebarProps {
  /** 搜索关键词 */
  query: string;
  onQueryChange: (value: string) => void;
  /** 当前选中的组件 */
  activeId: string;
  onNavigate: (id: string) => void;
  /** 返回组件概览 */
  onOverview: () => void;
  /** 打开安装与使用指南 */
  onGuide: () => void;
  /** 过滤后的组件列表 */
  visible: DemoEntry[];
  className?: string;
}

/** 搜索图标 */
function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="size-3.5"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" strokeLinecap="round" />
    </svg>
  );
}

/** 分组折叠箭头 */
function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={cn(
        "size-3 shrink-0 transition-transform duration-[var(--star-duration-fast)] ease-[var(--star-ease-out)]",
        open ? "rotate-90" : "rotate-0",
      )}
    >
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 把命中关键词的片段包成高亮；大小写不敏感，未命中时原样返回 */
function highlight(text: string, keyword: string) {
  if (!keyword) return text;
  const index = text.toLowerCase().indexOf(keyword);
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-[3px] bg-[var(--star-primary-soft)] px-0.5 text-[var(--star-primary)]">
        {text.slice(index, index + keyword.length)}
      </mark>
      {text.slice(index + keyword.length)}
    </>
  );
}

/**
 * 左侧组件导航：搜索 + 可折叠分组 + 快捷键提示。
 * 全部组件一次铺开太长，默认只展开当前所在分组；搜索时自动展开全部命中分组。
 * @param props 搜索词、当前项、跳转回调与过滤后的组件
 * @returns 侧栏内容
 */
export const Sidebar = memo(function Sidebar({
  query,
  onQueryChange,
  activeId,
  onNavigate,
  onOverview,
  onGuide,
  visible,
  className,
}: SidebarProps) {
  const { t, lang, isEn } = useI18n();
  const keyword = query.trim().toLowerCase();
  const sections = useMemo(
    () =>
      demoGroups
        .map((group) => ({ group, items: visible.filter((item) => item.group === group.id) }))
        .filter((section) => section.items.length > 0),
    [visible],
  );

  const activeGroup = demos.find((item) => item.id === activeId)?.group;
  const [collapsed, setCollapsed] = useState<Set<string>>(
    () => new Set(demoGroups.filter((group) => group.id !== activeGroup).map((group) => group.id)),
  );

  // 切换组件时只展开目标分组，不收起用户已经打开的分组，避免列表整段跳动
  useEffect(() => {
    if (!activeGroup || keyword) return;
    setCollapsed((current) => {
      if (!current.has(activeGroup)) return current;
      const next = new Set(current);
      next.delete(activeGroup);
      return next;
    });
  }, [activeGroup, keyword]);

  const allCollapsed = sections.every((section) => collapsed.has(section.group.id));

  /**
   * 点分组标题收起 / 展开自己。
   * 只有「切换到别的组件」时才不主动收起其他分组，避免列表整段跳动。
   * @param id 分组 id
   */
  function toggleGroup(id: string) {
    setCollapsed((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setCollapsed(
      allCollapsed ? new Set() : new Set(demoGroups.map((group) => group.id)),
    );
  }

  return (
    <div className={cn("flex h-full flex-col", className)}>
      <div className="shrink-0 border-b border-[var(--star-border)] p-4">
        <div className="relative">
          <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--star-fg-3)]">
            <SearchIcon />
          </span>
          <input
            data-search-input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={t("搜索组件", "Search components")}
            aria-label={t("搜索组件", "Search components")}
            autoComplete="off"
            spellCheck={false}
            className={cn(
              "h-10 w-full rounded-[var(--star-radius-sm)] border border-[var(--star-border)]",
              "bg-[var(--star-surface)] pl-8 pr-9 text-[13px] text-[var(--star-fg)]",
              "placeholder:text-[var(--star-fg-3)]",
              "transition-[border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
              "focus-visible:border-[var(--star-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
              "[&::-webkit-search-cancel-button]:hidden",
            )}
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label={t("清空搜索", "Clear search")}
              className="absolute right-1.5 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]"
            >
              ×
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-[var(--star-border)] bg-[var(--star-surface-2)] px-1.5 py-0.5 text-[10px] leading-none text-[var(--star-fg-3)]">
              /
            </kbd>
          )}
        </div>
      </div>

      <nav
        aria-label={t("组件导航", "Component navigation")}
        data-star-scroll=""
        className="pg-scroll min-h-0 flex-1 overflow-y-auto px-2 py-4"
      >
        <button
          type="button"
          onClick={onGuide}
          aria-current={activeId === "guide" ? "page" : undefined}
          className={cn(
            "relative flex h-9 w-full items-center gap-2 rounded-[var(--star-radius-sm)] pl-3 pr-2 text-left text-[13px]",
            "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
            activeId === "guide"
              ? "bg-[var(--star-surface-2)] font-medium text-[var(--star-fg)]"
              : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute left-1 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full transition-colors duration-[var(--star-duration)]",
              activeId === "guide" ? "bg-[var(--star-primary)]" : "bg-transparent",
            )}
          />
          <span>{t("安装与使用", "Install & usage")}</span>
          <span className="ml-auto text-[10px] text-[var(--star-fg-3)]">{t("指南", "Guide")}</span>
        </button>

        <button
          type="button"
          onClick={onOverview}
          aria-current={activeId === "overview" ? "page" : undefined}
          className={cn(
            "mt-0.5",
            "relative flex h-9 w-full items-center gap-2 rounded-[var(--star-radius-sm)] pl-3 pr-2 text-left text-[13px]",
            "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
            activeId === "overview"
              ? "bg-[var(--star-surface-2)] font-medium text-[var(--star-fg)]"
              : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute left-1 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full transition-colors duration-[var(--star-duration)]",
              activeId === "overview" ? "bg-[var(--star-primary)]" : "bg-transparent",
            )}
          />
          <span>{t("组件概览", "Overview")}</span>
          <span className="ml-auto text-[10px] text-[var(--star-fg-3)]">
            {visible.length} / {demos.length}
          </span>
        </button>

        {sections.length === 0 ? (
          <p className="px-2 py-6 text-xs leading-relaxed text-[var(--star-fg-3)]">
            {t("没有匹配的组件，换个关键词试试。", "No matching components. Try another keyword.")}
          </p>
        ) : (
          <div className="mt-3 flex flex-col gap-1">
            <div className="mb-1 flex items-center justify-between px-2">
              <span className="text-[10px] text-[var(--star-fg-3)]">
                {keyword
                  ? t(`${visible.length} 个匹配`, `${visible.length} matches`)
                  : t(
                      `${sections.length} 组 · ${visible.length} 个`,
                      `${sections.length} groups · ${visible.length} items`,
                    )}
              </span>
              {keyword ? null : (
                <button
                  type="button"
                  onClick={toggleAll}
                  className="rounded px-1.5 py-0.5 text-[10px] text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                >
                  {allCollapsed ? t("全部展开", "Expand all") : t("全部收起", "Collapse all")}
                </button>
              )}
            </div>
            {sections.map(({ group, items }) => {
              const open = keyword ? true : !collapsed.has(group.id);
              const hasActive = items.some((item) => item.id === activeId);
              return (
                <div key={group.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={open}
                    title={groupHint(group.id, lang)}
                    className={cn(
                      "group flex h-8 w-full items-center gap-1.5 rounded-[var(--star-radius-sm)] px-2 text-left",
                      "transition-colors duration-[var(--star-duration-fast)]",
                      "hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                      hasActive && !open
                        ? "text-[var(--star-fg)]"
                        : "text-[var(--star-fg-2)]",
                    )}
                  >
                    <span className="text-[var(--star-fg-3)]">
                      <ChevronIcon open={open} />
                    </span>
                    <span className="truncate text-[11px] font-semibold uppercase tracking-[0.12em]">
                      {groupLabel(group.id, lang)}
                    </span>
                    <span className="ml-auto shrink-0 text-[10px] tabular-nums text-[var(--star-fg-3)]">
                      {items.length}
                    </span>
                  </button>
                  {/*
                    用 grid-template-rows 0fr → 1fr 做高度过渡：
                    子项高度未知也能动画，且不写死 max-height。
                    容器只负责高度，透明度交给子项错峰，避免两层淡入叠在一起发灰。
                  */}
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows]",
                      "motion-reduce:transition-none",
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                    style={{
                      transitionDuration: open
                        ? "var(--star-duration-slow)"
                        : "var(--star-duration)",
                      transitionTimingFunction: open
                        ? "var(--star-ease-out)"
                        : "cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div
                        inert={open ? undefined : true}
                        className="mb-1 mt-0.5 flex flex-col gap-0.5 pl-2"
                      >
                        {items.map((item, index) => {
                          const active = activeId === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              data-demo-id={item.id}
                              onClick={() => onNavigate(item.id)}
                              aria-current={active ? "page" : undefined}
                              tabIndex={open ? undefined : -1}
                              title={lang === "en" ? item.summaryEn : item.summary}
                              style={{
                                transitionDelay: open
                                  ? `${20 + Math.min(index, 6) * 10}ms`
                                  : "0ms",
                                transitionDuration: open
                                  ? "200ms"
                                  : "var(--star-duration)",
                                transitionTimingFunction: open
                                  ? "var(--star-ease-out)"
                                  : "cubic-bezier(0.4, 0, 0.2, 1)",
                              }}
                              className={cn(
                                "relative flex h-8 w-full items-center rounded-[var(--star-radius-sm)] pl-3 pr-2 text-left text-[13px]",
                                "transition-[color,background-color,opacity,transform] ease-[var(--star-ease-out)]",
                                "motion-reduce:transition-none",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                                open ? "translate-y-0 opacity-100" : "-translate-y-0.5 opacity-0",
                                active
                                  ? "bg-[var(--star-surface-2)] font-medium text-[var(--star-fg)]"
                                  : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
                              )}
                            >
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "absolute left-1 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full transition-colors duration-[var(--star-duration)]",
                                  active ? "bg-[var(--star-primary)]" : "bg-transparent",
                                )}
                              />
                              <span className="truncate">{highlight(item.name, keyword)}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </nav>

      <div className="shrink-0 border-t border-[var(--star-border)] px-4 py-4 text-[11px] leading-relaxed text-[var(--star-fg-3)]">
        <p>
          {isEn ? (
            <>
              Press <kbd className="rounded border border-[var(--star-border)] px-1">/</kbd> to search,{" "}
              <kbd className="rounded border border-[var(--star-border)] px-1">Esc</kbd> to clear
            </>
          ) : (
            <>
              按 <kbd className="rounded border border-[var(--star-border)] px-1">/</kbd> 搜索，
              <kbd className="ml-1 rounded border border-[var(--star-border)] px-1">Esc</kbd> 清空
            </>
          )}
        </p>
        <p>{t("改 src 源码即时 HMR", "Instant HMR on src edits")}</p>
      </div>
    </div>
  );
});

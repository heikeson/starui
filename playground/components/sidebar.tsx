import { cn } from "@heikeson/starui";
import { demoGroups, type DemoEntry } from "../registry";

interface SidebarProps {
  /** 搜索关键词 */
  query: string;
  onQueryChange: (value: string) => void;
  /** 当前选中的组件 */
  activeId: string;
  onNavigate: (id: string) => void;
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

/**
 * 左侧组件导航：搜索 + 分组列表 + 快捷键提示。
 * 当前项用左侧竖条标记，序号按过滤后的顺序重排。
 * @param props 搜索词、当前项、跳转回调与过滤后的组件
 * @returns 侧栏内容
 */
export function Sidebar({
  query,
  onQueryChange,
  activeId,
  onNavigate,
  visible,
  className,
}: SidebarProps) {
  const sections = demoGroups
    .map((group) => ({ group, items: visible.filter((item) => item.group === group.id) }))
    .filter((section) => section.items.length > 0);

  let order = 0;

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
            placeholder="搜索组件"
            aria-label="搜索组件"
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
              aria-label="清空搜索"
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

      <nav aria-label="组件导航" className="pg-scroll min-h-0 flex-1 overflow-y-auto px-2 py-4">
        {sections.length === 0 ? (
          <p className="px-2 py-6 text-xs leading-relaxed text-[var(--star-fg-3)]">
            没有匹配的组件，换个关键词试试。
          </p>
        ) : (
          <div className="flex flex-col gap-6">
            {sections.map(({ group, items }) => (
              <div key={group.id} className="flex flex-col gap-0.5">
                <div className="flex items-baseline justify-between px-2 pb-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--star-fg-3)]">
                    {group.label}
                  </p>
                  <span className="text-[10px] tabular-nums text-[var(--star-fg-3)]">
                    {items.length}
                  </span>
                </div>
                {items.map((item) => {
                  order += 1;
                  const active = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-demo-id={item.id}
                      onClick={() => onNavigate(item.id)}
                      aria-current={active ? "page" : undefined}
                      title={item.summary}
                      className={cn(
                        "relative flex h-9 w-full items-center gap-2 rounded-[var(--star-radius-sm)] pl-3 pr-2 text-left text-[13px]",
                        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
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
                      <span className="truncate">{item.name}</span>
                      <span
                        aria-hidden="true"
                        className="ml-auto shrink-0 text-[10px] tabular-nums text-[var(--star-fg-3)]"
                      >
                        {String(order).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </nav>

      <div className="shrink-0 border-t border-[var(--star-border)] px-4 py-4 text-[11px] leading-relaxed text-[var(--star-fg-3)]">
        <p>
          按 <kbd className="rounded border border-[var(--star-border)] px-1">/</kbd> 搜索，
          <kbd className="ml-1 rounded border border-[var(--star-border)] px-1">Esc</kbd> 清空
        </p>
        <p>改 src 源码即时 HMR</p>
      </div>
    </div>
  );
}

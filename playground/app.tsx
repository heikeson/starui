import { useCallback, useEffect, useMemo, useState } from "react";
import { Button, ToastProvider } from "@heikeson/starui";
import { DemoCard } from "./components/demo-card";
import { Sidebar } from "./components/sidebar";
import { ThemeToggle, type Theme } from "./components/theme-toggle";
import { ViewportSwitch, type ViewportId } from "./components/viewport-switch";
import { demoGroups, demos } from "./registry";

const THEME_KEY = "starui-playground-theme";

/** 读取初始主题：本地记忆优先，否则跟随系统 */
function readTheme(): Theme {
  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** 读取地址栏锚点 */
function readHashId(): string {
  return decodeURIComponent(window.location.hash.replace(/^#/, ""));
}

/** 菜单图标 */
function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className="size-4"
    >
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 预览页外壳：顶栏（主题 / 视口）+ 左侧导航 + 组件卡片列表。
 * @returns 页面元素
 */
export function App() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [viewport, setViewport] = useState<ViewportId>("full");
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(() => {
    const hashId = readHashId();
    return demos.some((item) => item.id === hashId) ? hashId : (demos[0]?.id ?? "");
  });
  const [navOpen, setNavOpen] = useState(false);

  // 主题写到 html.dark，令牌与 color-scheme 一起生效
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const keyword = query.trim().toLowerCase();

  const visible = useMemo(() => {
    if (!keyword) return demos;
    return demos.filter((item) =>
      `${item.name} ${item.id} ${item.summary}`.toLowerCase().includes(keyword),
    );
  }, [keyword]);

  const sections = useMemo(
    () =>
      demoGroups
        .map((group) => ({ group, items: visible.filter((item) => item.group === group.id) }))
        .filter((section) => section.items.length > 0),
    [visible],
  );

  const visibleKey = visible.map((item) => item.id).join(",");

  // 深链：#button 直达，刷新后保持
  useEffect(() => {
    const hashId = readHashId();
    if (!hashId) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hashId)?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // 滚动监听：把当前居顶的卡片同步到左侧导航
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const cards = document.querySelectorAll<HTMLElement>("[data-demo-id]");
      let current = cards[0]?.dataset.demoId ?? "";
      cards.forEach((card) => {
        if (card.getBoundingClientRect().top <= 140) current = card.dataset.demoId ?? current;
      });
      if (!current) return;
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [visibleKey]);

  // 移动端抽屉打开时锁定背景滚动
  useEffect(() => {
    if (!navOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [navOpen]);

  // `/` 聚焦搜索，Esc 关闭抽屉；输入框内不劫持按键
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setNavOpen(false);
        return;
      }
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if (typing) return;

      // 抽屉打开时会同时存在两个搜索框，优先取可见的那个
      const inputs = Array.from(
        document.querySelectorAll<HTMLInputElement>("[data-search-input]"),
      );
      const input = inputs.find((element) => element.offsetParent !== null) ?? inputs[0];
      if (!input) return;
      event.preventDefault();
      input.focus();
      input.select();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
    setActiveId(id);
    setNavOpen(false);
  }, []);

  const scrollToTop = useCallback(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const sidebarProps = {
    query,
    onQueryChange: setQuery,
    activeId,
    onNavigate: navigate,
    visible,
  };

  return (
    <ToastProvider position="bottom-right">
      <div id="top" className="min-h-dvh">
        <header className="pg-header sticky top-0 z-40 border-b border-[var(--star-border)]">
          <div className="mx-auto flex h-14 w-full max-w-[1500px] items-center gap-2 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              aria-label="打开组件导航"
              aria-expanded={navOpen}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] lg:hidden"
            >
              <MenuIcon />
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="flex min-w-0 items-center gap-2.5 rounded-[8px] pr-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[var(--star-fg)] text-[13px] font-semibold text-[var(--star-bg)]"
              >
                S
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="truncate text-sm font-semibold text-[var(--star-fg)]">
                  StarUI
                </span>
                <span className="truncate text-[10px] tracking-wide text-[var(--star-fg-3)]">
                  Playground · 组件预览
                </span>
              </span>
            </button>

            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-[11px] tabular-nums text-[var(--star-fg-3)] sm:block">
                {visible.length}/{demos.length} 个组件
              </span>
              <ViewportSwitch value={viewport} onChange={setViewport} />
              <ThemeToggle theme={theme} onChange={setTheme} />
            </div>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-[1500px]">
          <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-64 shrink-0 overflow-hidden border-r border-[var(--star-border)] lg:block">
            <Sidebar {...sidebarProps} className="h-full" />
          </aside>

          <main className="min-w-0 flex-1 px-4 pb-24 pt-7 sm:px-6 lg:px-10">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--star-fg-3)]">
                <span className="rounded-full border border-[var(--star-border)] px-2 py-0.5">
                  Vite HMR
                </span>
                <span className="rounded-full border border-[var(--star-border)] px-2 py-0.5">
                  直接渲染 src
                </span>
                <span className="rounded-full border border-[var(--star-border)] px-2 py-0.5">
                  --star-* 令牌
                </span>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-[var(--star-fg)]">
                组件预览
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--star-fg-2)]">
                左侧按分组挑组件，右侧即时看到真实渲染结果。改
                <code className="mx-1 rounded bg-[var(--star-surface-2)] px-1 py-0.5 text-[12px]">
                  src
                </code>
                下的组件或令牌，页面会自动热更新；每张卡片底部可复制 demo 源码。
              </p>
              {keyword ? (
                <p className="text-xs text-[var(--star-fg-3)]">
                  「{query.trim()}」命中 {visible.length} 个组件
                </p>
              ) : null}
            </div>

            <div className="mt-8">
              {sections.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-[var(--star-radius-lg)] border border-dashed border-[var(--star-border-strong)] bg-[var(--star-surface)] px-6 py-16 text-center">
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-full bg-[var(--star-surface-2)] text-sm text-[var(--star-fg-3)]"
                  >
                    ?
                  </span>
                  <p className="text-sm font-medium text-[var(--star-fg)]">
                    没有匹配「{query.trim()}」的组件
                  </p>
                  <p className="max-w-xs text-xs leading-relaxed text-[var(--star-fg-2)]">
                    试试「按钮」「输入」「动效」这类关键词，或者清空搜索看全部 {demos.length} 个组件。
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setQuery("")}>
                    清空搜索
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-10">
                  {sections.map(({ group, items }) => (
                    <section
                      key={group.id}
                      aria-labelledby={`group-${group.id}`}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h2
                          id={`group-${group.id}`}
                          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--star-fg-3)]"
                        >
                          {group.label}
                        </h2>
                        <span className="text-[11px] text-[var(--star-fg-3)]">{group.hint}</span>
                        <span
                          aria-hidden="true"
                          className="hidden h-px flex-1 bg-[var(--star-border)] sm:block"
                        />
                        <span className="text-[11px] tabular-nums text-[var(--star-fg-3)]">
                          {items.length}
                        </span>
                      </div>
                      <div className="flex flex-col gap-5">
                        {items.map((entry, index) => (
                          <DemoCard
                            key={entry.id}
                            entry={entry}
                            viewport={viewport}
                            index={index}
                          />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </main>
        </div>

        {navOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              aria-label="关闭组件导航"
              onClick={() => setNavOpen(false)}
              className="absolute inset-0 bg-black/40"
            />
            <div className="absolute inset-y-0 left-0 flex w-[min(84vw,18rem)] flex-col border-r border-[var(--star-border)] bg-[var(--star-bg)] shadow-[var(--star-shadow-pop)]">
              <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--star-border)] px-4">
                <span className="text-sm font-semibold text-[var(--star-fg)]">组件导航</span>
                <button
                  type="button"
                  onClick={() => setNavOpen(false)}
                  aria-label="关闭"
                  className="inline-flex size-7 items-center justify-center rounded-[8px] text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]"
                >
                  ×
                </button>
              </div>
              <Sidebar {...sidebarProps} className="min-h-0 flex-1" />
            </div>
          </div>
        ) : null}
      </div>
    </ToastProvider>
  );
}

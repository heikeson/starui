import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Button,
  STAR_PALETTES,
  STAR_SHAPES,
  STAR_SURFACES,
  ToastProvider,
  useStylePacks,
  type StarShape,
  type StarSurface,
} from "@heikeson/starui";
import { DemoDetail } from "./components/demo-detail";
import { GuidePage } from "./components/guide-page";
import { OverviewPage } from "./components/overview-page";
import { Sidebar } from "./components/sidebar";
import {
  ThemeStudio,
  customAccentCss,
  normalizeAccent,
  type PaletteSelection,
} from "./components/theme-studio";
import {
  ThemeToggle,
  type Theme,
  type ThemeOrigin,
} from "./components/theme-toggle";
import { ViewportSwitch, type ViewportId } from "./components/viewport-switch";
import { demos } from "./registry";

const THEME_KEY = "starui-playground-theme";
const PALETTE_KEY = "starui-playground-palette";
const ACCENT_KEY = "starui-playground-accent";
const SHAPE_KEY = "starui-playground-shape";
const SURFACE_KEY = "starui-playground-surface";
const OVERVIEW_ID = "overview";
const GUIDE_ID = "guide";

/** 非组件页面：概览与安装指南 */
const PAGE_IDS = [OVERVIEW_ID, GUIDE_ID];

/** 读取初始主题：本地记忆优先，否则跟随系统 */
function readTheme(): Theme {
  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** 读取配色选择：只接受已注册预设或 custom */
function readPalette(): PaletteSelection {
  const stored = window.localStorage.getItem(PALETTE_KEY);
  if (stored === "custom") return "custom";
  if (stored && STAR_PALETTES.some((name) => name === stored)) {
    return stored as PaletteSelection;
  }
  return "teal";
}

/** 读取自定义主色；非法值回落到默认靛蓝 */
function readAccent(): string {
  return normalizeAccent(window.localStorage.getItem(ACCENT_KEY) ?? "") ?? "#4f46e5";
}

/** 读取圆角形状；只接受样式包注册的预设 */
function readShape(): StarShape {
  const stored = window.localStorage.getItem(SHAPE_KEY);
  if (stored && STAR_SHAPES.some((name) => name === stored)) {
    return stored as StarShape;
  }
  return "default";
}

/** 读取表面风格；只接受样式包注册的预设 */
function readSurface(): StarSurface {
  const stored = window.localStorage.getItem(SURFACE_KEY);
  if (stored && STAR_SURFACES.some((name) => name === stored)) {
    return stored as StarSurface;
  }
  return "default";
}

/** 读取地址栏锚点，兼容 `#dialog` 与 `#/dialog`；非法百分号编码时退回原文，不能让整页白屏 */
function readHashId(): string {
  const raw = window.location.hash.replace(/^#\/?/, "");
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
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
 * 预览页外壳：顶栏 + 左侧导航 + 单组件详情，锚点即当前组件。
 * 一次只看一个组件，避免长列表越滚越长；`#marquee` 这类深链刷新后仍停在原处。
 * @returns 页面元素
 */
export function App() {
  const { packs } = useStylePacks();
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [palette, setPalette] = useState<PaletteSelection>(readPalette);
  const [customAccent, setCustomAccent] = useState(readAccent);
  const [shape, setShape] = useState<StarShape>(readShape);
  const [surface, setSurface] = useState<StarSurface>(readSurface);
  const themeTransition = useRef<ViewTransition | null>(null);
  const [viewport, setViewport] = useState<ViewportId>("full");
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(() => {
    const hashId = readHashId();
    return PAGE_IDS.includes(hashId) || demos.some((item) => item.id === hashId)
      ? hashId
      : OVERVIEW_ID;
  });
  const [navOpen, setNavOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  // 主题写到 html.dark，令牌与 color-scheme 一起生效
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // 配色写在 html 上，组件、舞台和预览壳层使用同一套令牌
  useEffect(() => {
    document.documentElement.dataset.starPalette = palette;
    window.localStorage.setItem(PALETTE_KEY, palette);
  }, [palette]);

  useEffect(() => {
    window.localStorage.setItem(ACCENT_KEY, customAccent);
  }, [customAccent]);

  // 形状预设写到 html 上，所有组件共享同一套圆角令牌
  useEffect(() => {
    const root = document.documentElement;
    if (shape === "default") delete root.dataset.starShape;
    else root.dataset.starShape = shape;
    window.localStorage.setItem(SHAPE_KEY, shape);
  }, [shape]);

  // 表面风格写到 html 上，portal 弹层也能共享同一套皮肤
  useEffect(() => {
    const root = document.documentElement;
    if (surface === "default") delete root.dataset.starSurface;
    else root.dataset.starSurface = surface;
    window.localStorage.setItem(SURFACE_KEY, surface);
  }, [surface]);

  // 样式包被移除后，当前选择回落到默认，避免留下一个没有 CSS 的 data 属性
  useEffect(() => {
    if (surface === "default") return;
    if (!packs.some((pack) => pack.id === surface)) setSurface("default");
  }, [packs, surface]);

  /**
   * 统一执行径向揭幕：先算出圆的半径与原点，再在浏览器快照之间同步写入新主题。
   * @param apply 在同一帧内完成 DOM 与 React 状态切换
   * @param origin 动画起点
   */
  const reveal = useCallback((apply: () => void, origin: ThemeOrigin) => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof document.startViewTransition !== "function" || reduceMotion) {
      apply();
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const x = Math.min(Math.max(origin.x, 0), width);
    const y = Math.min(Math.max(origin.y, 0), height);
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 32;

    root.style.setProperty("--pg-theme-x", `${x}px`);
    root.style.setProperty("--pg-theme-y", `${y}px`);
    root.style.setProperty("--pg-theme-radius", `${radius}px`);

    const transition = document.startViewTransition(() => {
      flushSync(apply);
    });
    themeTransition.current = transition;

    void transition.finished
      .catch(() => {})
      .finally(() => {
        if (themeTransition.current !== transition) return;
        themeTransition.current = null;
        root.style.removeProperty("--pg-theme-x");
        root.style.removeProperty("--pg-theme-y");
        root.style.removeProperty("--pg-theme-radius");
      });
  }, []);

  /**
   * 亮暗切换：优先用 View Transition 从按钮位置做圆形揭幕。
   * 快照由浏览器合成，避免全页逐元素变色造成掉帧；减弱动效时直接切换。
   */
  const changeTheme = useCallback(
    (next: Theme, origin: ThemeOrigin) => {
      if (next === theme) return;
      const root = document.documentElement;
      reveal(() => {
        // 先同步写 class，再 flush 状态，让新快照里的控件也已经是目标主题
        root.classList.toggle("dark", next === "dark");
        setTheme(next);
      }, origin);
    },
    [reveal, theme],
  );

  const changePalette = useCallback(
    (next: PaletteSelection, origin: ThemeOrigin, accent?: string) => {
      const root = document.documentElement;
      reveal(() => {
        if (accent) setCustomAccent(accent);
        root.dataset.starPalette = next;
        setPalette(next);
      }, origin);
    },
    [reveal],
  );

  const keyword = query.trim().toLowerCase();

  const visible = useMemo(() => {
    if (!keyword) return demos;
    return demos.filter((item) =>
      `${item.name} ${item.id} ${item.summary}`.toLowerCase().includes(keyword),
    );
  }, [keyword]);

  const activeIndex = demos.findIndex((item) => item.id === activeId);
  const active = activeIndex >= 0 ? demos[activeIndex] : undefined;
  // 上一页 / 下一页按「当前搜索结果」走，避免翻到被过滤掉的组件
  const visibleIndex = visible.findIndex((item) => item.id === activeId);
  const prev = visibleIndex > 0 ? visible[visibleIndex - 1] : undefined;
  const next = visibleIndex >= 0 ? visible[visibleIndex + 1] : undefined;

  // 搜索把当前组件过滤掉时，自动落到第一条结果，而不是显示「没有匹配」
  useEffect(() => {
    if (!keyword) return;
    if ((activeId === OVERVIEW_ID || activeId === GUIDE_ID) && visible.length > 0) {
      setActiveId(visible[0].id);
      window.history.replaceState(null, "", `#${visible[0].id}`);
      return;
    }
    if (visible.length === 0) return;
    if (visible.some((item) => item.id === activeId)) return;
    const first = visible[0].id;
    setActiveId(first);
    window.history.replaceState(null, "", `#${first}`);
  }, [visible, activeId, keyword]);

  const navigate = useCallback((id: string) => {
    if (id === OVERVIEW_ID || id === GUIDE_ID) setQuery("");
    setActiveId(id);
    setNavOpen(false);
    window.history.pushState(null, "", `#${id}`);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  // 浏览器前进 / 后退时跟随锚点
  useEffect(() => {
    function handlePopState() {
      const hashId = readHashId();
      if (!hashId || hashId === OVERVIEW_ID) {
        setActiveId(OVERVIEW_ID);
        return;
      }
      if (hashId === GUIDE_ID) {
        setActiveId(GUIDE_ID);
        return;
      }
      if (demos.some((item) => item.id === hashId)) setActiveId(hashId);
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // 移动端抽屉打开时锁定背景滚动
  useEffect(() => {
    if (!navOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [navOpen]);

  // `/` 聚焦搜索、Esc 关抽屉或清空搜索；输入框内不劫持按键
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (navOpen) {
          setNavOpen(false);
          return;
        }
        setQuery((current) => (current ? "" : current));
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
  }, [navOpen]);

  const sidebarProps = {
    query,
    onQueryChange: setQuery,
    activeId,
    onNavigate: navigate,
    visible,
    onOverview: () => navigate(OVERVIEW_ID),
    onGuide: () => navigate(GUIDE_ID),
  };

  return (
    <ToastProvider position="bottom-right">
      {palette === "custom" ? (
        <style dangerouslySetInnerHTML={{ __html: customAccentCss(customAccent) }} />
      ) : null}
      <div className="min-h-dvh">
        <header className="pg-header sticky top-0 z-40 border-b border-[var(--star-border)]">
          <div className="mx-auto flex h-[var(--pg-header-h)] w-full max-w-[var(--pg-shell-max)] items-center gap-2 px-[var(--pg-gutter)]">
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              aria-label="打开组件导航"
              aria-expanded={navOpen}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] lg:hidden"
            >
              <MenuIcon />
            </button>

            <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => navigate(OVERVIEW_ID)}
                aria-label="返回 StarUI 组件概览"
                className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[var(--star-fg)] text-[13px] font-semibold text-[var(--star-bg)] transition-transform duration-[var(--star-duration)] hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                S
              </button>
              <span className="hidden min-w-0 flex-col leading-tight sm:flex">
                <span className="truncate text-sm font-semibold text-[var(--star-fg)]">StarUI</span>
                <span className="truncate text-[11px] tracking-wide text-[var(--star-fg-3)]">
                  {import.meta.env.DEV ? "Playground · 组件预览" : "组件目录 · 预览站"}
                </span>
              </span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-[11px] tabular-nums text-[var(--star-fg-3)] xl:block">
                {visible.length}/{demos.length} 个组件
              </span>
              <ViewportSwitch value={viewport} onChange={setViewport} />
              <ThemeStudio
                theme={theme}
                palette={palette}
                customAccent={customAccent}
                shape={shape}
                surface={surface}
                onPaletteChange={changePalette}
                onCustomAccentChange={(color, origin) => changePalette("custom", origin, color)}
                onShapeChange={setShape}
                onSurfaceChange={setSurface}
              />
              <ThemeToggle theme={theme} onChange={changeTheme} />
            </div>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-[var(--pg-shell-max)]">
          <aside className="pg-sidebar hidden shrink-0 border-r border-[var(--star-border)] lg:block">
            <Sidebar {...sidebarProps} />
          </aside>

          <main className="min-w-0 flex-1 px-[var(--pg-gutter)] pb-24 pt-8">
            {activeId === OVERVIEW_ID ? (
              <OverviewPage onNavigate={navigate} />
            ) : activeId === GUIDE_ID ? (
              <GuidePage onNavigate={navigate} />
            ) : active ? (
              <DemoDetail
                entry={active}
                viewport={viewport}
                prev={prev}
                next={next}
                onNavigate={navigate}
              />
            ) : (
              <div className="flex flex-col items-start gap-4 rounded-[var(--star-radius-lg)] border border-dashed border-[var(--star-border-strong)] bg-[var(--star-surface)] px-6 py-16">
                <p className="text-sm font-medium text-[var(--star-fg)]">
                  没有匹配「{query.trim()}」的组件
                </p>
                <p className="max-w-sm text-xs leading-relaxed text-[var(--star-fg-2)]">
                  试试「按钮」「输入」「动效」这类关键词，或清空搜索后从左侧挑一个。
                </p>
                <Button variant="outline" size="sm" onClick={() => setQuery("")}>
                  清空搜索
                </Button>
              </div>
            )}
          </main>
        </div>

        <AnimatePresence>
          {navOpen ? (
            <motion.div
              key="mobile-nav"
              className="fixed inset-0 z-50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.08 : 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.button
                type="button"
                aria-label="关闭组件导航"
                onClick={() => setNavOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0.08 : 0.18 }}
                className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
              />
              <motion.div
                initial={reduceMotion ? { opacity: 0 } : { x: "-100%" }}
                animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { x: "-100%" }}
                transition={
                  reduceMotion
                    ? { duration: 0.1 }
                    : { type: "spring", stiffness: 380, damping: 36, mass: 0.9 }
                }
                className="pg-drawer absolute inset-y-0 left-0 flex flex-col border-r border-[var(--star-border)] bg-[var(--star-bg)] shadow-[var(--star-shadow-float)]"
              >
                <div className="flex h-[var(--pg-header-h)] shrink-0 items-center justify-between border-b border-[var(--star-border)] px-4">
                  <span className="text-sm font-semibold text-[var(--star-fg)]">组件导航</span>
                  <button
                    type="button"
                    onClick={() => setNavOpen(false)}
                    aria-label="关闭"
                    className="inline-flex size-7 items-center justify-center rounded-[8px] text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                  >
                    ×
                  </button>
                </div>
                <Sidebar {...sidebarProps} className="min-h-0 flex-1" />
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </ToastProvider>
  );
}

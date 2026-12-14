import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Button,
  STAR_PALETTES,
  STAR_SHAPES,
  STAR_SURFACES,
  ThemeProvider,
  ThemeToggle,
  ToastProvider,
  revealTheme,
  useSurfaceTransition,
  useStylePacks,
  type RevealOrigin,
  type StarShape,
  type StarSurface,
  type ThemeToggleTheme,
} from "@heikeson/starui";
import { DemoDetail } from "./components/demo-detail";
import { GuidePage } from "./components/guide-page";
import { OverviewPage } from "./components/overview-page";
import { Sidebar } from "./components/sidebar";
import { useI18n } from "./i18n";
import {
  ThemeStudio,
  customAccentCss,
  normalizeAccent,
  type PaletteSelection,
} from "./components/theme-studio";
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

interface WorkbenchPageProps {
  activeId: string;
  active: (typeof demos)[number] | undefined;
  viewport: ViewportId;
  prev: (typeof demos)[number] | undefined;
  next: (typeof demos)[number] | undefined;
  query: string;
  onClearQuery: () => void;
  onNavigate: (id: string) => void;
}

/**
 * 当前组件页。
 * 材质切换由外层 data 属性驱动 CSS，页面本身不必重渲染；图标上下文变化仍会
 * 正常传到 memo 子树中的 Icon 消费者。
 */
const WorkbenchPage = memo(function WorkbenchPage({
  activeId,
  active,
  viewport,
  prev,
  next,
  query,
  onClearQuery,
  onNavigate,
}: WorkbenchPageProps) {
  const { isEn, t } = useI18n();
  return (
    <main className="min-w-0 flex-1 px-[var(--pg-gutter)] pb-24 pt-8">
      {activeId === OVERVIEW_ID ? (
        <OverviewPage onNavigate={onNavigate} />
      ) : activeId === GUIDE_ID ? (
        <GuidePage onNavigate={onNavigate} />
      ) : active ? (
        <DemoDetail
          entry={active}
          viewport={viewport}
          prev={prev}
          next={next}
          onNavigate={onNavigate}
        />
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-[var(--star-radius-lg)] border border-dashed border-[var(--star-border-strong)] bg-[var(--star-surface)] px-6 py-16">
          <p className="text-sm font-medium text-[var(--star-fg)]">
            {isEn ? `No components match "${query.trim()}"` : `没有匹配「${query.trim()}」的组件`}
          </p>
          <p className="max-w-sm text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "试试「按钮」「输入」「动效」这类关键词，或清空搜索后从左侧挑一个。",
              "Try keywords like “button”, “input” or “motion”, or clear the search and pick from the sidebar.",
            )}
          </p>
          <Button variant="outline" size="sm" onClick={onClearQuery}>
            {t("清空搜索", "Clear search")}
          </Button>
        </div>
      )}
    </main>
  );
});

/** 读取初始主题：本地记忆优先，否则跟随系统 */
function readTheme(): ThemeToggleTheme {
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

/** 把材质写到根节点；portal 弹层也共享同一套皮肤。 */
function applySurface(root: HTMLElement, surface: StarSurface): void {
  if (surface === "default") delete root.dataset.starSurface;
  else root.dataset.starSurface = surface;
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

/** GitHub 标记图标 */
function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.42.36.79 1.08.79 2.18v3.24c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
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
  const { t, isEn, toggleLang } = useI18n();
  const [theme, setTheme] = useState<ThemeToggleTheme>(readTheme);
  const [palette, setPalette] = useState<PaletteSelection>(readPalette);
  const [customAccent, setCustomAccent] = useState(readAccent);
  const [shape, setShape] = useState<StarShape>(readShape);
  const [surface, setSurface] = useState<StarSurface>(readSurface);
  const [viewport, setViewport] = useState<ViewportId>("full");
  const [query, setQuery] = useState("");
  const [studioOpen, setStudioOpen] = useState(false);
  const [activeId, setActiveId] = useState(() => {
    const hashId = readHashId();
    return PAGE_IDS.includes(hashId) || demos.some((item) => item.id === hashId)
      ? hashId
      : OVERVIEW_ID;
  });
  const [navOpen, setNavOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { transitionSurface } = useSurfaceTransition({ surface, packs });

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

  /**
   * 亮暗切换：只负责「把新主题写到 DOM 和状态」。
   * 圆形揭幕由 ThemeToggle 组件自己的 `reveal` 处理（组件内部调库的 revealTheme），
   * 这里再包一层就变成两层 View Transition，正是要避免的重复。
   */
  const changeTheme = useCallback(
    (next: ThemeToggleTheme | "system", _origin: RevealOrigin) => {
      // 顶栏用 switch 样式，只有 light / dark 两态，system 不会出现；兜底为 light
      const resolved: ThemeToggleTheme = next === "system" ? "light" : next;
      if (resolved === theme) return;
      document.documentElement.classList.toggle("dark", resolved === "dark");
      setTheme(resolved);
    },
    [theme],
  );

  /**
   * 配色切换：配色工作室是 playground 自己的功能，不是库组件，
   * 所以这里直接调库导出的 `revealTheme`（库里唯一那份揭幕实现）来做圆形展开。
   */
  const changePalette = useCallback(
    (next: PaletteSelection, origin: RevealOrigin, accent?: string) => {
      const root = document.documentElement;
      revealTheme({
        apply: () => {
          if (accent) setCustomAccent(accent);
          root.dataset.starPalette = next;
          setPalette(next);
        },
        origin,
      });
    },
    [],
  );

  /**
   * 切换材质时，把 html 与状态放进同一个 React 更新。
   * ThemeProvider 内层 div 的 data-star-surface 同步变化，浏览器只需一次样式失效；
   * portal 弹层也立即拿到新材质，不经过一帧旧样式。
   */
  const changeSurface = useCallback(
    (next: StarSurface) => {
      if (next === surface) return;
      transitionSurface({
        next,
        apply: () => {
          applySurface(document.documentElement, next);
          window.localStorage.setItem(SURFACE_KEY, next);
          setSurface(next);
        },
      });
    },
    [surface, transitionSurface],
  );

  // 首屏同步 html 上的表面属性；后续切换由 changeSurface 与状态一起写入。
  useLayoutEffect(() => {
    applySurface(document.documentElement, surface);
    // 只在首屏同步；切换由 changeSurface 和状态更新一起完成。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 样式包被移除后，当前选择回落到默认，避免留下一个没有 CSS 的 data 属性
  useEffect(() => {
    if (surface === "default") return;
    if (!packs.some((pack) => pack.id === surface)) changeSurface("default");
  }, [changeSurface, packs, surface]);

  const changeCustomAccent = useCallback(
    (color: string, origin: RevealOrigin) => changePalette("custom", origin, color),
    [changePalette],
  );

  const keyword = query.trim().toLowerCase();

  const visible = useMemo(() => {
    if (!keyword) return demos;
    return demos.filter((item) =>
      `${item.name} ${item.id} ${item.summary} ${item.summaryEn}`.toLowerCase().includes(keyword),
    );
  }, [keyword]);

  // 使用事件值更新搜索，保持 setState 的引用不变，Sidebar 才能在材质切换时跳过。
  const updateQuery = useCallback((value: string) => setQuery(value), []);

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

  const overview = useCallback(() => navigate(OVERVIEW_ID), [navigate]);
  const guide = useCallback(() => navigate(GUIDE_ID), [navigate]);
  const clearQuery = useCallback(() => setQuery(""), []);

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
    onQueryChange: updateQuery,
    activeId,
    onNavigate: navigate,
    visible,
    onOverview: overview,
    onGuide: guide,
  };

  return (
    <ThemeProvider surface={surface} className="min-h-dvh">
      <ToastProvider position="bottom-right">
        {palette === "custom" ? (
          <style dangerouslySetInnerHTML={{ __html: customAccentCss(customAccent) }} />
        ) : null}
        <header className="pg-header sticky top-0 z-40 border-b border-[var(--star-border)]">
          <div className="mx-auto flex h-[var(--pg-header-h)] w-full max-w-[var(--pg-shell-max)] items-center gap-2 px-[var(--pg-gutter)]">
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              aria-label={t("打开组件导航", "Open component navigation")}
              aria-expanded={navOpen}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] lg:hidden"
            >
              <MenuIcon />
            </button>

            <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => navigate(OVERVIEW_ID)}
                aria-label={t("返回 StarUI 组件概览", "Back to StarUI overview")}
                className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[var(--star-fg)] text-[13px] font-semibold text-[var(--star-bg)] transition-transform duration-[var(--star-duration)] hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                S
              </button>
              <span className="hidden min-w-0 flex-col leading-tight sm:flex">
                <span className="truncate text-sm font-semibold text-[var(--star-fg)]">StarUI</span>
                <span className="truncate text-[11px] tracking-wide text-[var(--star-fg-3)]">
                  {import.meta.env.DEV
                    ? t("Playground · 组件预览", "Playground · Component Preview")
                    : t("组件目录 · 预览站", "Component Catalog · Preview")}
                </span>
              </span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-[11px] tabular-nums text-[var(--star-fg-3)] xl:block">
                {visible.length}/{demos.length} {t("个组件", "components")}
              </span>
              <button
                type="button"
                onClick={toggleLang}
                aria-label={isEn ? "Switch to Chinese" : "Switch to English"}
                title={isEn ? "Switch to Chinese" : "切换到英文"}
                className="inline-flex h-8 items-center rounded-[8px] border border-[var(--star-border)] bg-[var(--star-surface)] px-2.5 text-[11px] font-semibold text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                {isEn ? "中" : "EN"}
              </button>
              <a
                href="https://github.com/heikeson/starui"
                target="_blank"
                rel="noreferrer"
                aria-label={t("在 GitHub 查看 StarUI 源码", "View StarUI source on GitHub")}
                title={t("GitHub 仓库", "GitHub repository")}
                className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[var(--star-border)] bg-[var(--star-surface)] px-2.5 text-[11px] font-medium text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                <GitHubIcon />
                <span className="hidden md:inline">GitHub</span>
              </a>
              <ViewportSwitch value={viewport} onChange={setViewport} />
              <ThemeStudio
                theme={theme}
                palette={palette}
                customAccent={customAccent}
                shape={shape}
                surface={surface}
                onPaletteChange={changePalette}
                onCustomAccentChange={changeCustomAccent}
                onShapeChange={setShape}
                onSurfaceChange={changeSurface}
                open={studioOpen}
                onOpenChange={setStudioOpen}
              />
              {/*
                直接用库组件：`switch` 样式就是原来的胶囊滑块外观。
                传 `reveal` 让组件自己跑圆形揭幕——不再在 app.tsx 里另外包一层，
                同一次切换只能有一次 View Transition。
              */}
              <ThemeToggle
                theme={theme}
                variant="switch"
                size="sm"
                reveal
                onThemeChange={changeTheme}
              />
            </div>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-[var(--pg-shell-max)]">
          <aside className="pg-sidebar hidden shrink-0 border-r border-[var(--star-border)] lg:block">
            <Sidebar {...sidebarProps} />
          </aside>

          <WorkbenchPage
            activeId={activeId}
            active={active}
            viewport={viewport}
            prev={prev}
            next={next}
            query={query}
            onClearQuery={clearQuery}
            onNavigate={navigate}
          />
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
                aria-label={t("关闭组件导航", "Close component navigation")}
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
                  <span className="text-sm font-semibold text-[var(--star-fg)]">
                    {t("组件导航", "Component navigation")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNavOpen(false)}
                    aria-label={t("关闭", "Close")}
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
      </ToastProvider>
    </ThemeProvider>
  );
}

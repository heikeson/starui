import { defineStylePack } from "../style-pack";
import { COMIC_MATERIAL_ICONS } from "./icons/comic";

const comicRadius = { xs: 0, sm: 0, md: 0, lg: 0, full: 999 } as const;
const comicFonts = {
  sans: '"Comic Neue", "Comic Sans MS", "Segoe UI", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, "SFMono-Regular", Consolas, monospace',
} as const;

/** 漫画：纸白分镜、4px 墨线、硬套印阴影、网点与对话气泡。 */
export const comicStylePack = defineStylePack({
  id: "comic",
  iconStyle: "comic",
  icons: COMIC_MATERIAL_ICONS,
  label: "漫画",
  labelEn: "Comic",
  description: "4px 墨线、硬套印阴影、网点分镜与对话气泡",
  descriptionEn: "4px ink outlines, hard offset print shadows, halftone panels and speech bubbles",
  builtin: true,
  tone: "light",
  transition: { effect: "none" },
  design: {
    colors: {
      bg: "#ffffff",
      surface: "#ffffff",
      "surface-2": "#fff6cc",
      "surface-3": "#ffe9e9",
      border: "#1a1a1a",
      "border-strong": "#1a1a1a",
      fg: "#1a1a1a",
      "fg-2": "#333333",
      "fg-3": "#6b6b6b",
      primary: "#ffcc00",
      "primary-hover": "#ff3333",
      "primary-fg": "#1a1a1a",
      "primary-soft": "#fff0a8",
      ring: "#3366ff",
      danger: "#ff3333",
      "danger-hover": "#cc1f1f",
      "danger-fg": "#ffffff",
      "danger-ring": "#ff3333",
      "danger-soft": "#ffe0e0",
      success: "#33cc33",
      "success-soft": "#e0ffe0",
      warning: "#ffcc00",
      "warning-soft": "#fff6cc",
      info: "#3366ff",
      "info-soft": "#e0e8ff",
      "info-ring": "#3366ff",
      "success-hover": "#2db62d",
      "success-fg": "#1a1a1a",
      "success-ring": "#33cc33",
      "warning-hover": "#edbd00",
      "warning-fg": "#1a1a1a",
      "warning-ring": "#ffcc00",
      "info-hover": "#2244ab",
      "info-fg": "#1a1a1a",
      overlay: "rgb(26 26 26 / 0.55)",
      selection: "#ffcc00",
      "scrollbar-thumb": "#1a1a1a",
      "scrollbar-thumb-hover": "#ff3333",
      "scrollbar-track": "#ffffff",
    },
    radius: comicRadius,
    fonts: comicFonts,
    shadows: {
      raise: "2px 2px 0 #1a1a1a",
      card: "4px 4px 0 #1a1a1a",
      pop: "6px 6px 0 #1a1a1a",
      float: "8px 8px 0 #1a1a1a",
    },
    motion: {
      "duration-instant": 80,
      "duration-fast": 100,
      duration: 100,
      "duration-slow": 100,
    },
    vars: {
      "comic-ink": "#1a1a1a",
      "comic-paper": "#ffffff",
      "comic-red": "#ff3333",
      "comic-yellow": "#ffcc00",
      "comic-blue": "#3366ff",
      "comic-green": "#33cc33",
      "comic-display": 'Bangers, Impact, "Arial Black", "PingFang SC", sans-serif',
      "comic-body": '"Comic Neue", "Comic Sans MS", "PingFang SC", sans-serif',
    },
  },
  css: `
/* 分镜纸：浅网点 + 一条横向墨线，网点不干扰正文 */
:where([data-star-surface="comic"]) {
  color-scheme: light;
  background-color: var(--star-bg);
  background-image:
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--star-comic-ink) 12%, transparent) 1px,
      transparent 0
    ),
    linear-gradient(
      0deg,
      transparent 0 96%,
      color-mix(in srgb, var(--star-comic-ink) 8%, transparent) 96% 96.4%,
      transparent 96.4%
    );
  background-size: 6px 6px, 100% 240px;
}

:where([data-star-surface="comic"]) ::selection {
  background: var(--star-selection);
  color: var(--star-comic-ink);
}

/* 卡片：直角分镜格、4px 墨线、4px 零模糊套印阴影 */
:where([data-star-surface="comic"]) [data-star-card],
[data-star-card][data-star-surface="comic"] {
  position: relative;
  border: 4px solid var(--star-comic-ink);
  border-radius: 0;
  background-color: var(--star-comic-paper);
  background-image: radial-gradient(
    circle at 1px 1px,
    color-mix(in srgb, var(--star-comic-ink) 7%, transparent) 1px,
    transparent 0
  );
  background-size: 6px 6px;
  box-shadow: 4px 4px 0 var(--star-comic-ink);
  transition:
    translate 100ms var(--star-ease-standard),
    box-shadow 100ms var(--star-ease-standard);
}

:where([data-star-surface="comic"]) [data-star-card]:hover,
[data-star-card][data-star-surface="comic"]:hover {
  translate: -1px -1px;
  box-shadow: 5px 5px 0 var(--star-comic-ink);
}

:where([data-star-surface="comic"]) [data-star-card-header] {
  border-bottom: 3px solid var(--star-comic-ink);
  background-color: color-mix(in srgb, var(--star-comic-yellow) 26%, transparent);
}

:where([data-star-surface="comic"]) [data-star-card-footer] {
  border-top: 3px solid var(--star-comic-ink);
}

/* 标题：Bangers 风格漫画体，粗、全大写、宽字距 */
:where([data-star-surface="comic"]) [data-star-card-title] {
  overflow-wrap: anywhere;
  font-family: var(--star-comic-display);
  font-size: clamp(1.1rem, 1.6vw + 0.75rem, 1.9rem);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-shadow: 2px 2px 0 color-mix(in srgb, var(--star-comic-yellow) 80%, transparent);
}

:where([data-star-surface="comic"]) [data-star-card-content] {
  font-family: var(--star-comic-body);
  line-height: 1.55;
}

/* 浮层：直角墨框 + 硬阴影；对话框顶部留粗墨条，像分镜标题框 */
:where([data-star-surface="comic"]) [data-star-popover],
:where([data-star-surface="comic"]) [data-star-popover-body],
:where([data-star-surface="comic"]) [data-star-dialog-panel],
:where([data-star-surface="comic"]) [data-star-picker-panel],
:where([data-star-surface="comic"]) [data-star-context-menu],
:where([data-star-surface="comic"]) [data-star-toast],
:where([data-star-surface="comic"]) [data-star-accordion][data-variant="bordered"],
:where([data-star-surface="comic"]) [data-star-calendar] {
  border: 4px solid var(--star-comic-ink);
  border-radius: 0;
  background-color: var(--star-comic-paper);
  box-shadow: 6px 6px 0 var(--star-comic-ink);
}

:where([data-star-surface="comic"]) [data-star-dialog-panel] {
  border-top-width: 12px;
  border-top-color: var(--star-comic-ink);
}

:where([data-star-surface="comic"]) [data-star-popover-body] {
  border-radius: 24px;
}

:where([data-star-surface="comic"]) [data-star-toast] {
  border-radius: 24px;
  border-left-width: 10px;
  border-left-color: var(--star-comic-yellow);
}

:where([data-star-surface="comic"]) [data-star-context-menu] {
  border-left-width: 10px;
  border-left-color: var(--star-comic-red);
}

/* 按钮：纸白、4px 墨框、直角、4px 硬影；hover 黄底放大 1.05 转 1 度，active 归零 */
:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  border: 4px solid var(--star-comic-ink);
  border-radius: 0;
  background-color: var(--star-btn-bg, var(--star-comic-paper));
  color: var(--star-btn-fg, var(--star-comic-ink));
  box-shadow: 4px 4px 0 var(--star-comic-ink);
  font-family: var(--star-comic-body);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition:
    background-color 100ms var(--star-ease-standard),
    color 100ms var(--star-ease-standard),
    scale 100ms var(--star-ease-standard),
    rotate 100ms var(--star-ease-standard),
    translate 100ms var(--star-ease-standard),
    box-shadow 100ms var(--star-ease-standard);
}

:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  background-color: var(--star-btn-hover, var(--star-comic-yellow));
  color: var(--star-btn-fg, var(--star-comic-ink));
  scale: 1.05;
  rotate: 1deg;
}

:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  background-color: var(--star-comic-red);
  color: var(--star-comic-paper);
  translate: 4px 4px;
  box-shadow: none;
}

:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="primary"] {
  background-color: var(--star-btn-bg, var(--star-comic-red));
  color: var(--star-btn-fg, var(--star-comic-paper));
}

:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="primary"]:hover {
  background-color: var(--star-btn-hover, var(--star-comic-yellow));
  color: var(--star-btn-fg, var(--star-comic-ink));
}

:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="primary"]:active {
  background-color: var(--star-comic-blue);
  color: var(--star-comic-paper);
}

:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"],
:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"] {
  background-color: var(--star-comic-red);
  color: var(--star-comic-paper);
}

:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"]:hover,
:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"]:hover {
  background-color: var(--star-comic-yellow);
  color: var(--star-comic-ink);
}

:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"]:active,
:where([data-star-surface="comic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"]:active {
  background-color: var(--star-comic-ink);
  color: var(--star-comic-paper);
}

:where([data-star-surface="comic"]) [data-star-button][data-type="text"] {
  border: 0;
  border-radius: 0;
  box-shadow: none;
  font-family: var(--star-comic-body);
  font-weight: 700;
  letter-spacing: 0.04em;
}

:where([data-star-surface="comic"]) [data-star-button][data-type="link"] {
  border: 0;
  border-radius: 0;
  box-shadow: none;
  font-family: var(--star-comic-body);
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 3px;
  text-underline-offset: 3px;
}

:where([data-star-surface="comic"]) [data-star-button]:focus-visible {
  outline: 4px solid var(--star-comic-blue);
  outline-offset: 2px;
}

/* 输入：纸白墨框，聚焦时黄色内条与蓝色外圈 */
:where([data-star-surface="comic"]) [data-star-input],
:where([data-star-surface="comic"]) [data-star-select] [role="combobox"] {
  border: 3px solid var(--star-comic-ink);
  border-radius: 0;
  background-color: var(--star-comic-paper);
  box-shadow: none;
  font-family: var(--star-comic-body);
  transition:
    border-color 100ms var(--star-ease-standard),
    box-shadow 100ms var(--star-ease-standard);
}

:where([data-star-surface="comic"]) [data-star-input]:focus,
:where([data-star-surface="comic"]) [data-star-input]:focus-within,
:where([data-star-surface="comic"]) [data-star-select] [role="combobox"]:focus-visible {
  border-color: var(--star-comic-ink);
  outline: 3px solid var(--star-comic-blue);
  outline-offset: 2px;
  box-shadow: inset 0 -4px 0 var(--star-comic-yellow);
}

:where([data-star-surface="comic"]) [data-star-input][data-status="error"],
:where([data-star-surface="comic"])
  [data-star-select]
  [role="combobox"][data-status="error"] {
  border-color: var(--star-comic-red);
}

:where([data-star-surface="comic"]) [data-star-input][data-status="warning"],
:where([data-star-surface="comic"])
  [data-star-select]
  [role="combobox"][data-status="warning"] {
  border-color: var(--star-comic-yellow);
}

:where([data-star-surface="comic"]) [data-star-input][data-status="success"],
:where([data-star-surface="comic"])
  [data-star-select]
  [role="combobox"][data-status="success"] {
  border-color: var(--star-comic-green);
}

/* 标签：胶囊气泡 + 3px 墨线；矩形标签保持直角 */
:where([data-star-surface="comic"]) [data-star-tag] {
  border: 3px solid var(--star-comic-ink);
  border-radius: var(--star-radius-full);
  box-shadow: 2px 2px 0 var(--star-comic-ink);
  font-family: var(--star-comic-body);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

:where([data-star-surface="comic"]) [data-star-tag][data-shape="rect"] {
  border-radius: 0;
}

:where([data-star-surface="comic"]) [data-star-badge] {
  border: 3px solid var(--star-comic-ink);
  box-shadow: 2px 2px 0 var(--star-comic-ink);
  font-family: var(--star-comic-body);
  font-weight: 700;
  letter-spacing: 0.04em;
}

:where([data-star-surface="comic"]) [data-star-badge][data-dot="true"] {
  border-width: 0;
  box-shadow: none;
}

/* 表格：4px 墨线分镜格、黄底表头、悬停整行变黄 */
:where([data-star-surface="comic"]) [data-star-table-scroll] {
  border: 4px solid var(--star-comic-ink);
  border-radius: 0;
  background-color: var(--star-comic-paper);
  box-shadow: 4px 4px 0 var(--star-comic-ink);
}

:where([data-star-surface="comic"]) [data-star-table] {
  border-collapse: collapse;
}

:where([data-star-surface="comic"]) [data-star-table] th {
  border: 3px solid var(--star-comic-ink);
  background-color: var(--star-comic-yellow);
  font-family: var(--star-comic-display);
  font-weight: 400;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

:where([data-star-surface="comic"]) [data-star-table] td {
  border: 2px solid var(--star-comic-ink);
  font-family: var(--star-comic-body);
}

:where([data-star-surface="comic"]) [data-star-table] tbody tr:hover {
  background-color: color-mix(in srgb, var(--star-comic-yellow) 46%, transparent);
}

/* 折叠：3px 墨线分隔，展开项顶部压黄色标题条 */
:where([data-star-surface="comic"]) [data-star-accordion] [data-state] {
  border-bottom: 3px solid var(--star-comic-ink);
}

:where([data-star-surface="comic"]) [data-star-accordion-trigger] {
  font-family: var(--star-comic-display);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: background-color 100ms var(--star-ease-standard);
}

:where([data-star-surface="comic"]) [data-star-accordion-trigger]:hover {
  background-color: color-mix(in srgb, var(--star-comic-yellow) 50%, transparent);
}

:where([data-star-surface="comic"])
  [data-star-accordion]
  [data-star-accordion-trigger][data-state="open"] {
  background-color: var(--star-comic-yellow);
}

/* 标签页：直角、4px 墨线，选中项红底白字 */
:where([data-star-surface="comic"]) [data-star-tabs-list] {
  border-bottom: 4px solid var(--star-comic-ink);
  border-radius: 0;
  background-color: transparent;
}

:where([data-star-surface="comic"])
  [data-star-tabs][data-variant="segmented"]
  [data-star-tabs-list],
:where([data-star-surface="comic"]) [data-star-tabs][data-variant="card"] [data-star-tabs-list] {
  border: 4px solid var(--star-comic-ink);
  border-radius: 0;
  background-color: var(--star-comic-paper);
}

:where([data-star-surface="comic"]) [data-star-tabs-list] button {
  border-radius: 0;
  font-family: var(--star-comic-display);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

:where([data-star-surface="comic"]) [data-star-tabs-indicator] {
  border-radius: 0;
  background-color: var(--star-comic-yellow);
  box-shadow: inset 0 0 0 3px var(--star-comic-ink);
}

:where([data-star-surface="comic"])
  [data-star-tabs][data-variant="segmented"]
  [data-state="active"] {
  color: var(--star-comic-ink);
}

:where([data-star-surface="comic"])
  [data-star-tabs][data-variant="line"]
  [data-star-tabs-list]
  [data-state="active"] {
  border-bottom-width: 4px;
  border-bottom-color: var(--star-comic-red);
}

/* 滚动条：粗墨线滑块，轨道纸白，像分镜边条 */
@supports not selector(::-webkit-scrollbar) {
  :where([data-star-surface="comic"]) [data-star-scroll] {
    scrollbar-width: thin;
    scrollbar-color: var(--star-scrollbar-thumb) var(--star-scrollbar-track);
  }
}

:where([data-star-surface="comic"]) [data-star-scroll]::-webkit-scrollbar {
  width: 12px;
  height: 12px;
}

:where([data-star-surface="comic"]) [data-star-scroll]::-webkit-scrollbar-track {
  background: var(--star-scrollbar-track);
}

:where([data-star-surface="comic"]) [data-star-scroll]::-webkit-scrollbar-thumb {
  border: 3px solid var(--star-scrollbar-track);
  border-radius: 0;
  background-color: var(--star-scrollbar-thumb);
}

:where([data-star-surface="comic"]) [data-star-scroll]::-webkit-scrollbar-thumb:hover,
:where([data-star-surface="comic"]) [data-star-scroll]::-webkit-scrollbar-thumb:active {
  background-color: var(--star-scrollbar-thumb-hover);
}

/* 装饰：网点、爆炸、速度线、闪光、对话圆与墨点 */
:where([data-star-surface="comic"]) [data-star-ornament] {
  filter: none;
}

:where([data-star-surface="comic"]) [data-star-ornament-svg] {
  display: block;
  width: 100%;
  height: 100%;
}

:where([data-star-surface="comic"]) [data-star-ornament][data-kind="halftone"] {
  color: var(--star-comic-ink);
  opacity: 0.35;
}

:where([data-star-surface="comic"]) [data-star-ornament][data-kind="burst"] {
  color: var(--star-comic-yellow);
}

:where([data-star-surface="comic"]) [data-star-ornament][data-kind="speed"] {
  color: var(--star-comic-ink);
  opacity: 0.7;
}

:where([data-star-surface="comic"]) [data-star-ornament][data-kind="sparkle"],
:where([data-star-surface="comic"]) [data-star-ornament][data-kind="glint"] {
  color: var(--star-comic-red);
}

:where([data-star-surface="comic"]) [data-star-ornament][data-kind="circle"] {
  color: var(--star-comic-blue);
}

:where([data-star-surface="comic"]) [data-star-ornament][data-kind="dots"] {
  color: var(--star-comic-ink);
  opacity: 0.4;
}

:where([data-star-surface="comic"]) [data-star-ornament][data-kind="blob"] {
  color: var(--star-comic-blue);
}

:where([data-star-surface="comic"]) [data-star-ornament][data-kind="tape"],
:where([data-star-surface="comic"]) [data-star-ornament][data-kind="pin"],
:where([data-star-surface="comic"]) [data-star-ornament][data-kind="staple"],
:where([data-star-surface="comic"]) [data-star-ornament][data-kind="scribble"],
:where([data-star-surface="comic"]) [data-star-ornament][data-kind="grid"],
:where([data-star-surface="comic"]) [data-star-ornament][data-kind="stamp"],
:where([data-star-surface="comic"]) [data-star-ornament][data-kind="torn"] {
  display: none;
}

@media (max-width: 360px) {
  :where([data-star-surface="comic"]) [data-star-card-title] {
    font-size: 1.05rem;
    letter-spacing: 0.02em;
  }

  :where([data-star-surface="comic"]) [data-star-card],
  [data-star-card][data-star-surface="comic"] {
    box-shadow: 2px 2px 0 var(--star-comic-ink);
  }

  :where([data-star-surface="comic"]) [data-star-table-scroll] {
    box-shadow: 2px 2px 0 var(--star-comic-ink);
  }

  :where([data-star-surface="comic"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
    font-size: 0.875rem;
    letter-spacing: 0.04em;
  }

  :where([data-star-surface="comic"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
    scale: none;
    rotate: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="comic"]) [data-star-card],
  :where([data-star-surface="comic"]) [data-star-button],
  :where([data-star-surface="comic"]) [data-star-input],
  :where([data-star-surface="comic"]) [data-star-select] [role="combobox"],
  :where([data-star-surface="comic"]) [data-star-accordion-trigger] {
    transition: none;
  }

  :where([data-star-surface="comic"]) [data-star-card]:hover,
  :where([data-star-surface="comic"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover,
  :where([data-star-surface="comic"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
    scale: none;
    rotate: none;
    translate: none;
  }

  :where([data-star-surface="comic"]) [data-star-ornament],
  :where([data-star-surface="comic"]) [data-star-ornament-svg] {
    animation: none !important;
  }
}

/* 硬边语言不做连续描线与弹性过冲：勾直接出现，星星直接落位 */
:where([data-star-surface="comic"]) [data-star-check-mark] {
  animation: none !important;
  stroke-dashoffset: 0;
}

:where([data-star-surface="comic"]) [data-star-rate-item][data-pop="true"] {
  animation: none !important;
}
`,
});

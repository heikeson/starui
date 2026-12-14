import { defineStylePack } from "../style-pack";
import { NOTION_MATERIAL_ICONS } from "./icons/notion";

const notionRadius = { xs: 4, sm: 4, md: 4, lg: 4, full: 999 } as const;
const notionFonts = {
  sans: 'ui-sans-serif, Inter, -apple-system, "Segoe UI", "PingFang SC", system-ui, sans-serif',
} as const;
const notionMotion = {
  "duration-instant": 120,
  "duration-fast": 150,
  duration: 150,
  "duration-slow": 150,
  ease: "cubic-bezier(0.2, 0, 0, 1)",
  "ease-out": "cubic-bezier(0.2, 0, 0, 1)",
  "ease-in": "cubic-bezier(0.2, 0, 0, 1)",
  "ease-standard": "cubic-bezier(0.2, 0, 0, 1)",
} as const;

const notionLightColors = {
  bg: "#f7f6f3",
  surface: "#ffffff",
  "surface-2": "#efedea",
  "surface-3": "#e3e1db",
  border: "#e9e7e4",
  "border-strong": "#d3d1cd",
  fg: "#37352f",
  "fg-2": "#5f5b53",
  "fg-3": "#78746b",
  primary: "#1a6fa8",
  "primary-hover": "#155c8c",
  "primary-fg": "#ffffff",
  "primary-soft": "#e3f3fb",
  ring: "rgb(26 111 168 / 0.34)",
  danger: "#d64545",
  "danger-hover": "#c23a3a",
  "danger-fg": "#ffffff",
  "danger-ring": "rgb(235 87 87 / 0.3)",
  "danger-soft": "#fdecec",
  success: "#2f7d5c",
  "success-soft": "#e8f3ee",
  warning: "#9a6b12",
  "warning-soft": "#fbf2dc",
  info: "#1a6fa8",
  "info-soft": "#e7f5fb",
  "info-ring": "rgb(26 111 168 / 0.3)",
  "success-hover": "#2f7d5c",
  "success-fg": "#ffffff",
  "success-ring": "transparent",
  "warning-hover": "#9a6b12",
  "warning-fg": "#ffffff",
  "warning-ring": "transparent",
  "info-hover": "#1a6fa8",
  "info-fg": "#ffffff",
  overlay: "rgb(15 15 15 / 0.32)",
  selection: "rgb(46 170 220 / 0.22)",
  "scrollbar-thumb": "#cfccc6",
  "scrollbar-thumb-hover": "#b8b4ac",
  "scrollbar-track": "#f7f6f3",
} as const;

const notionDarkColors = {
  bg: "#191919",
  surface: "#252525",
  "surface-2": "#2f2f2f",
  "surface-3": "#373737",
  border: "#373737",
  "border-strong": "#4a4a4a",
  fg: "#e9e9e7",
  "fg-2": "#b8b8b4",
  "fg-3": "#8f8f8a",
  primary: "#6bb0d8",
  "primary-hover": "#8ac8e8",
  "primary-fg": "#10222c",
  "primary-soft": "#1e3a49",
  ring: "rgb(107 176 216 / 0.4)",
  danger: "#ff7369",
  "danger-hover": "#ff8c83",
  "danger-fg": "#2a1210",
  "danger-ring": "rgb(255 115 105 / 0.36)",
  "danger-soft": "#3a1d1c",
  success: "#6fbf94",
  "success-soft": "#1c3329",
  warning: "#d9a65a",
  "warning-soft": "#3a2f1c",
  info: "#6bb0d8",
  "info-soft": "#1e3340",
  "info-ring": "rgb(107 176 216 / 0.36)",
  "success-hover": "#6fbf94",
  "success-fg": "#16181d",
  "success-ring": "transparent",
  "warning-hover": "#d9a65a",
  "warning-fg": "#16181d",
  "warning-ring": "transparent",
  "info-hover": "#6bb0d8",
  "info-fg": "#16181d",
  overlay: "rgb(0 0 0 / 0.55)",
  selection: "rgb(107 176 216 / 0.3)",
  "scrollbar-thumb": "#4a4a4a",
  "scrollbar-thumb-hover": "#5c5c5c",
  "scrollbar-track": "#191919",
} as const;

/** Notion：米色纸面、1px 发丝线、克制的 hover 与独立暗色模式。 */
export const notionStylePack = defineStylePack({
  id: "notion",
  iconStyle: "notion",
  icons: NOTION_MATERIAL_ICONS,
  label: "Notion",
  labelEn: "Notion",
  description: "纸面阅读、1px 发丝线与只变色不位移的克制交互",
  descriptionEn: "Paper-like reading, 1px hairlines and restrained color-only interactions without movement",
  builtin: true,
  tone: "both",
  transition: { effect: "crossfade", duration: 180 },
  design: {
    colors: notionLightColors,
    radius: notionRadius,
    fonts: notionFonts,
    shadows: {
      raise: "none",
      card: "none",
      pop: "0 8px 24px rgb(15 15 15 / 0.12)",
      float: "0 8px 24px rgb(15 15 15 / 0.12)",
    },
    motion: notionMotion,
    vars: {
      "notion-paper": "#f7f6f3",
      "notion-white": "#ffffff",
      "notion-hover": "#efedea",
      "notion-hairline": "#e9e7e4",
      "notion-ink": "#37352f",
      "notion-link": "#2eaadc",
      "notion-red": "#eb5757",
      "notion-callout": "#efedea",
      "notion-sidebar": "#f1f0ed",
      "notion-page-width": "708px",
      "notion-section-gap": "48px",
      "notion-card-pad": "16px",
      "notion-element-gap": "8px",
      "notion-density": "compact",
      "notion-line": "1px",
    },
  },
  darkDesign: {
    colors: notionDarkColors,
    radius: notionRadius,
    fonts: notionFonts,
    shadows: {
      raise: "none",
      card: "none",
      pop: "0 8px 24px rgb(0 0 0 / 0.35)",
      float: "0 8px 24px rgb(0 0 0 / 0.35)",
    },
    motion: notionMotion,
    vars: {
      "notion-paper": "#191919",
      "notion-white": "#252525",
      "notion-hover": "#2f2f2f",
      "notion-hairline": "#373737",
      "notion-ink": "#e9e9e7",
      "notion-link": "#6bb0d8",
      "notion-red": "#ff7369",
      "notion-callout": "#2a2a2a",
      "notion-sidebar": "#202020",
      "notion-page-width": "708px",
      "notion-section-gap": "48px",
      "notion-card-pad": "16px",
      "notion-element-gap": "8px",
      "notion-density": "compact",
      "notion-line": "1px",
    },
  },
  css: `
:where([data-star-surface="notion"]) {
  color-scheme: light;
  background-color: var(--star-bg);
  background-image: radial-gradient(
    circle at 1px 1px,
    color-mix(in srgb, var(--star-fg) 3%, transparent) 0.6px,
    transparent 0.9px
  );
  background-size: 16px 16px;
}

:where(.dark) :where([data-star-surface="notion"]),
:where([data-theme="dark"]) :where([data-star-surface="notion"]),
:where([data-star-surface="notion"]).dark,
:where([data-star-surface="notion"])[data-theme="dark"] {
  color-scheme: dark;
}

/* Notion 禁止位移 / 缩放；覆盖 motion 与基础 hover 的 transform */
:where([data-star-surface="notion"]) [data-star-card],
:where([data-star-surface="notion"]) [data-star-button],
:where([data-star-surface="notion"]) [data-star-tag] {
  transform: none !important;
  translate: none !important;
  scale: none !important;
}

:where([data-star-surface="notion"]) ::selection {
  background: var(--star-selection);
}

/* 卡片：白纸、1px 发丝线、4px 圆角、无阴影；hover 只换底色 */
:where([data-star-surface="notion"]) [data-star-card],
[data-star-card][data-star-surface="notion"] {
  border: 1px solid var(--star-border);
  border-radius: 4px;
  background-color: var(--star-surface);
  background-image: none;
  box-shadow: none !important;
  transition: background-color 150ms var(--star-ease-standard);
}

:where([data-star-surface="notion"]) [data-star-card]:hover,
[data-star-card][data-star-surface="notion"]:hover {
  background-color: var(--star-surface-2);
}

:where([data-star-surface="notion"]) [data-star-card]:active,
[data-star-card][data-star-surface="notion"]:active {
  background-color: var(--star-surface-3);
}

:where([data-star-surface="notion"]) [data-star-card]:focus-visible,
[data-star-card][data-star-surface="notion"]:focus-visible {
  outline: 2px solid var(--star-ring);
  outline-offset: 2px;
}

:where([data-star-surface="notion"]) [data-star-card-header] {
  border-bottom: 1px solid var(--star-border);
}

:where([data-star-surface="notion"]) [data-star-card-title] {
  font-size: clamp(1.25rem, 3.4vw, 1.5rem);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}

:where([data-star-surface="notion"]) [data-star-card-content] {
  color: var(--star-fg-2);
  font-weight: 400;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

:where([data-star-surface="notion"]) [data-star-card-footer] {
  padding-top: 1rem;
  border-top: 1px solid var(--star-border);
}

/* 按钮：4px 圆角，hover / active 只改颜色，不做位移与缩放 */
:where([data-star-surface="notion"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  border: 1px solid transparent;
  border-radius: 4px;
  box-shadow: none !important;
  font-weight: 500;
  letter-spacing: 0;
  text-transform: none;
  transition:
    background-color 150ms var(--star-ease-standard),
    border-color 150ms var(--star-ease-standard),
    color 150ms var(--star-ease-standard);
}

:where([data-star-surface="notion"]) [data-star-button][data-type="primary"] {
  border-color: transparent;
  background-color: var(--star-primary);
  color: var(--star-primary-fg);
}

:where([data-star-surface="notion"]) [data-star-button][data-type="primary"]:hover {
  background-color: var(--star-primary-hover);
  color: var(--star-primary-fg);
}

:where([data-star-surface="notion"]) [data-star-button][data-type="primary"]:active {
  background-color: var(--star-primary-hover);
}

:where([data-star-surface="notion"])
  [data-star-button]:not([data-type="primary"]):not([data-type="danger"]):not(
    [data-danger="true"]
  ):not([data-type="text"]):not([data-type="link"]) {
  border-color: var(--star-border);
  background-color: transparent;
  color: var(--star-fg);
}

:where([data-star-surface="notion"])
  [data-star-button]:not([data-type="primary"]):not([data-type="danger"]):not(
    [data-danger="true"]
  ):not([data-type="text"]):not([data-type="link"]):hover {
  background-color: var(--star-surface-2);
  color: var(--star-fg);
}

:where([data-star-surface="notion"])
  [data-star-button]:not([data-type="primary"]):not([data-type="danger"]):not(
    [data-danger="true"]
  ):not([data-type="text"]):not([data-type="link"]):active {
  background-color: var(--star-surface-3);
}

:where([data-star-surface="notion"]) [data-star-button][data-type="danger"],
:where([data-star-surface="notion"]) [data-star-button][data-danger="true"] {
  border-color: transparent;
  background-color: var(--star-danger);
  color: var(--star-danger-fg);
}

:where([data-star-surface="notion"]) [data-star-button][data-type="danger"]:hover,
:where([data-star-surface="notion"]) [data-star-button][data-danger="true"]:hover {
  background-color: var(--star-danger-hover);
}

:where([data-star-surface="notion"]) [data-star-button][data-type="text"] {
  border: 0;
  box-shadow: none !important;
  color: var(--star-fg-2);
}

:where([data-star-surface="notion"]) [data-star-button][data-type="text"]:hover {
  background-color: var(--star-surface-2);
  color: var(--star-fg);
}

:where([data-star-surface="notion"]) [data-star-button][data-type="text"]:active {
  background-color: var(--star-surface-3);
}

:where([data-star-surface="notion"]) [data-star-button][data-type="link"] {
  border: 0;
  box-shadow: none !important;
  color: var(--star-primary);
}

:where([data-star-surface="notion"]) [data-star-button]:focus-visible {
  outline: 2px solid var(--star-ring);
  outline-offset: 2px;
  box-shadow: none;
}

:where([data-star-surface="notion"]) [data-star-tabs-trigger]:focus-visible,
:where([data-star-surface="notion"]) [data-star-tag]:focus-visible {
  outline: 2px solid var(--star-ring);
  outline-offset: 2px;
}

/* 输入：1px 发丝线，聚焦只留一条底边规则 */
:where([data-star-surface="notion"]) [data-star-input],
:where([data-star-surface="notion"]) [data-star-select] [role="combobox"] {
  border: 1px solid var(--star-border);
  border-radius: 4px;
  background-color: var(--star-surface);
  box-shadow: none;
  font-weight: 400;
  transition:
    background-color 150ms var(--star-ease-standard),
    border-color 150ms var(--star-ease-standard),
    box-shadow 150ms var(--star-ease-standard);
}

:where([data-star-surface="notion"]) [data-star-input]::placeholder {
  color: var(--star-fg-3);
  opacity: 1;
}

:where([data-star-surface="notion"]) [data-star-input]:hover,
:where([data-star-surface="notion"]) [data-star-select] [role="combobox"]:hover {
  background-color: var(--star-surface-2);
}

:where([data-star-surface="notion"]) [data-star-input]:focus,
:where([data-star-surface="notion"]) [data-star-input]:focus-within,
:where([data-star-surface="notion"]) [data-star-select] [role="combobox"]:focus-visible {
  border-color: var(--star-border);
  outline: none;
  background-color: var(--star-surface);
  box-shadow: inset 0 -1px 0 var(--star-border-strong);
}

/* 标签与徽标：保留语义色，但只留 1px 线与 4px 圆角 */
:where([data-star-surface="notion"]) [data-star-tag] {
  border: 1px solid color-mix(in srgb, var(--tag-color, currentColor) 40%, transparent);
  border-radius: 4px;
  box-shadow: none !important;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.02em;
}

:where([data-star-surface="notion"]) [data-star-tag]:hover {
  box-shadow: none !important;
}

:where([data-star-surface="notion"]) [data-star-tag][data-shape="pill"] {
  border-radius: 999px;
}

:where([data-star-surface="notion"]) [data-star-badge] {
  border: 1px solid var(--star-border);
  border-radius: 999px;
  box-shadow: none !important;
  animation: none;
  font-weight: 500;
}

:where([data-star-surface="notion"]) [data-star-badge][data-dot="true"] {
  border: 0;
}

/* 表格：1px 线，表头不反色，行 hover 只换底色 */
:where([data-star-surface="notion"]) [data-star-table-scroll] {
  border: 1px solid var(--star-border);
  border-radius: 4px;
  background-color: var(--star-surface);
  box-shadow: none;
}

:where([data-star-surface="notion"]) [data-star-table] {
  border-collapse: collapse;
}

:where([data-star-surface="notion"]) [data-star-table] thead tr,
:where([data-star-surface="notion"]) [data-star-table] tbody tr {
  border-bottom: 0;
}

:where([data-star-surface="notion"]) [data-star-table] th {
  border-bottom: 1px solid var(--star-border);
  background-color: transparent;
  color: var(--star-fg-2);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: none;
}

:where([data-star-surface="notion"]) [data-star-table] td {
  border-bottom: 1px solid var(--star-border);
  font-weight: 400;
}

:where([data-star-surface="notion"]) [data-star-table] tbody tr {
  transition: background-color 150ms var(--star-ease-standard);
}

:where([data-star-surface="notion"]) [data-star-table] tbody tr:hover {
  background-color: var(--star-surface-2);
}

:where([data-star-surface="notion"]) [data-star-table] tbody tr:last-child td {
  border-bottom: 0;
}

/* 浮层：唯一的阴影出口，仍是 1px 线 + 4px 圆角 */
:where([data-star-surface="notion"]) [data-star-popover],
:where([data-star-surface="notion"]) [data-star-dialog-panel],
:where([data-star-surface="notion"]) [data-star-picker-panel],
:where([data-star-surface="notion"]) [data-star-context-menu],
:where([data-star-surface="notion"]) [data-star-toast],
:where([data-star-surface="notion"]) [data-star-accordion][data-variant="bordered"] {
  border: 1px solid var(--star-border);
  border-radius: 4px;
  background-color: var(--star-surface);
  box-shadow: var(--star-shadow-pop);
}

/* 折叠：条目只用 1px 分隔，触发器 hover 只换底色 */
:where([data-star-surface="notion"])
  [data-star-accordion]:not([data-variant="bordered"]) {
  background-color: transparent;
  box-shadow: none;
}

:where([data-star-surface="notion"]) [data-star-accordion-item] {
  border-bottom: 1px solid var(--star-border);
}

:where([data-star-surface="notion"]) [data-star-accordion-trigger] {
  border-radius: 4px;
  font-weight: 500;
  transition: background-color 150ms var(--star-ease-standard);
}

:where([data-star-surface="notion"]) [data-star-accordion-trigger]:hover {
  background-color: var(--star-surface-2);
  color: var(--star-fg);
}

:where([data-star-surface="notion"]) [data-star-accordion-content] {
  color: var(--star-fg-2);
  font-weight: 400;
  line-height: 1.6;
}

/* 标签页：1px 线、4px 圆角，指示块不漂浮 */
:where([data-star-surface="notion"]) [data-star-tabs-list] {
  border: 1px solid var(--star-border);
  border-radius: 4px;
  background-color: transparent;
}

:where([data-star-surface="notion"]) [data-star-tabs-trigger] {
  border-radius: 4px;
  box-shadow: none;
  font-weight: 500;
}

:where([data-star-surface="notion"]) [data-star-tabs-indicator] {
  border: 1px solid var(--star-border);
  border-radius: 4px;
  background-color: var(--star-surface);
  box-shadow: none;
}

/* 滚动条：细、低对比，轨道融进纸面 */
@supports not selector(::-webkit-scrollbar) {
  :where([data-star-surface="notion"]) [data-star-scroll],
  :where([data-star-surface="notion"]) [data-star-tabs-list] {
    scrollbar-width: thin;
    scrollbar-color: var(--star-scrollbar-thumb) var(--star-scrollbar-track);
  }
}

:where([data-star-surface="notion"]) [data-star-scroll]::-webkit-scrollbar,
:where([data-star-surface="notion"]) [data-star-tabs-list]::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

:where([data-star-surface="notion"]) [data-star-scroll]::-webkit-scrollbar-track,
:where([data-star-surface="notion"]) [data-star-tabs-list]::-webkit-scrollbar-track {
  background: var(--star-scrollbar-track);
}

:where([data-star-surface="notion"]) [data-star-scroll]::-webkit-scrollbar-thumb,
:where([data-star-surface="notion"]) [data-star-tabs-list]::-webkit-scrollbar-thumb {
  border: 2px solid transparent;
  border-radius: 4px;
  background-color: var(--star-scrollbar-thumb);
  background-clip: padding-box;
}

:where([data-star-surface="notion"]) [data-star-scroll]::-webkit-scrollbar-thumb:hover,
:where([data-star-surface="notion"]) [data-star-tabs-list]::-webkit-scrollbar-thumb:hover {
  background-color: var(--star-scrollbar-thumb-hover);
}

/* 装饰：只留像纸面批注的形态，响亮形态直接隐藏 */
:where([data-star-surface="notion"]) [data-star-ornament] {
  color: var(--star-fg-3);
  opacity: 0.28;
  filter: none;
}

:where([data-star-surface="notion"]) [data-star-ornament-svg] {
  filter: none;
}

:where([data-star-surface="notion"]) [data-star-ornament][data-kind="tape"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="pin"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="burst"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="halftone"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="speed"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="sparkle"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="glint"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="blob"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="stamp"] {
  display: none;
}

:where([data-star-surface="notion"]) [data-star-ornament][data-kind="scribble"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="circle"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="staple"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="grid"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="torn"],
:where([data-star-surface="notion"]) [data-star-ornament][data-kind="dots"] {
  opacity: 0.2;
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="notion"]) [data-star-card],
  :where([data-star-surface="notion"]) [data-star-button],
  :where([data-star-surface="notion"]) [data-star-input],
  :where([data-star-surface="notion"]) [data-star-select] [role="combobox"],
  :where([data-star-surface="notion"]) [data-star-table] tbody tr,
  :where([data-star-surface="notion"]) [data-star-accordion-trigger] {
    transition: none;
  }

  :where([data-star-surface="notion"]) [data-star-ornament] {
    animation: none;
  }
}

@media (max-width: 360px) {
  :where([data-star-surface="notion"]) [data-star-popover],
  :where([data-star-surface="notion"]) [data-star-dialog-panel],
  :where([data-star-surface="notion"]) [data-star-picker-panel],
  :where([data-star-surface="notion"]) [data-star-context-menu],
  :where([data-star-surface="notion"]) [data-star-toast],
  :where([data-star-surface="notion"]) [data-star-accordion][data-variant="bordered"] {
    box-shadow: none;
  }

  :where([data-star-surface="notion"]) [data-star-button]:focus-visible {
    outline-offset: -2px;
  }

  :where([data-star-surface="notion"]) [data-star-card]:focus-visible,
  [data-star-card][data-star-surface="notion"]:focus-visible,
  :where([data-star-surface="notion"]) [data-star-tabs-trigger]:focus-visible,
  :where([data-star-surface="notion"]) [data-star-tag]:focus-visible {
    outline-offset: -2px;
  }

  :where([data-star-surface="notion"]) [data-star-ornament] {
    display: none;
  }
}
`,
});

import { defineStylePack } from "../style-pack";
import { CEL_MATERIAL_ICONS } from "./icons/cel";

const celRadius = { xs: 0, sm: 0, md: 0, lg: 0, full: 999 } as const;
const celFonts = {
  sans: '"Inter", "Arial Black", Helvetica, ui-sans-serif, system-ui, sans-serif',
  mono: 'ui-monospace, "Cascadia Code", "SFMono-Regular", Consolas, monospace',
} as const;
const celMotion = {
  "duration-instant": 75,
  "duration-fast": 75,
  duration: 75,
  "duration-slow": 150,
  ease: "linear",
  "ease-out": "linear",
  "ease-in": "linear",
  "ease-standard": "linear",
} as const;

/** 赛璐璐动画：粗墨线、平涂、硬阴影与 75ms 抽帧式交互。 */
export const celStylePack = defineStylePack({
  id: "cel",
  iconStyle: "cel",
  icons: CEL_MATERIAL_ICONS,
  label: "赛璐璐",
  description: "3px 墨线、平涂色块、硬阴影与挤压式按压",
  builtin: true,
  tone: "light",
  transition: { effect: "none" },
  design: {
    colors: {
      bg: "#fafaf5",
      surface: "#fffdf7",
      "surface-2": "#f2f0e7",
      "surface-3": "#e8e5d9",
      border: "#1a1a2e",
      "border-strong": "#1a1a2e",
      fg: "#1a1a2e",
      "fg-2": "#3d3d50",
      "fg-3": "#5c5c70",
      primary: "#e63946",
      "primary-hover": "#ff4d5a",
      "primary-fg": "#ffffff",
      "primary-soft": "#fbdde0",
      ring: "rgb(230 57 70 / 0.42)",
      danger: "#d62839",
      "danger-hover": "#b81f2f",
      "danger-fg": "#ffffff",
      "danger-ring": "rgb(214 40 57 / 0.38)",
      "danger-soft": "#fbdde0",
      success: "#1f7a4d",
      "success-soft": "#d9f5e5",
      warning: "#8a6400",
      "warning-soft": "#fdf1c1",
      info: "#1d6f9e",
      "info-soft": "#d9eefb",
      "info-ring": "rgb(78 168 222 / 0.38)",
      "success-hover": "#4e9673",
      "success-fg": "#ffffff",
      "success-ring": "rgb(31 122 77 / 0.38)",
      "warning-hover": "#a28435",
      "warning-fg": "#ffffff",
      "warning-ring": "rgb(138 100 0 / 0.38)",
      "info-hover": "#4d8eb3",
      "info-fg": "#ffffff",
      overlay: "rgb(26 26 46 / 0.58)",
      selection: "rgb(241 196 15 / 0.52)",
      "scrollbar-thumb": "#1a1a2e",
      "scrollbar-thumb-hover": "#e63946",
      "scrollbar-track": "#f2f0e7",
    },
    radius: celRadius,
    fonts: celFonts,
    shadows: {
      raise: "2px 2px 0 var(--star-cel-ink)",
      card: "4px 4px 0 var(--star-cel-ink)",
      pop: "8px 8px 0 var(--star-cel-ink)",
      float: "10px 10px 0 var(--star-cel-ink)",
    },
    motion: celMotion,
    vars: {
      "cel-ink": "#1a1a2e",
      "cel-white": "#fafaf5",
      "cel-red": "#e63946",
      "cel-red-hover": "#ff4d5a",
      "cel-aqua": "#4ea8de",
      "cel-grass": "#2ecc71",
      "cel-sunset": "#f1c40f",
      "cel-paper": "#fffdf7",
      "cel-page-width": "1120px",
      "cel-section-gap": "80px",
      "cel-card-pad": "24px",
      "cel-element-gap": "16px",
      "cel-density": "comfortable",
      "cel-line": "3px",
    },
  },
  css: `
:where([data-star-surface="cel"]) {
  color-scheme: light;
  font-weight: 700;
  background-color: var(--star-bg);
  background-image:
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--star-cel-ink) 8%, transparent) 1px,
      transparent 1.2px
    ),
    repeating-linear-gradient(
      135deg,
      transparent 0 13px,
      color-mix(in srgb, var(--star-cel-aqua) 4%, transparent) 13px 14px
    );
  background-size: 18px 18px, 100% 100%;
}

/* 关闭 motion 的通用 transform，让 CSS 的 translate / scale 精确执行抽帧挤压 */
:where([data-star-surface="cel"]) [data-star-card],
:where([data-star-surface="cel"]) [data-star-button] {
  transform: none !important;
}

:where([data-star-surface="cel"]) ::selection {
  background: var(--star-selection);
  color: var(--star-cel-ink);
}

/* 卡片：纸白平涂、3px 墨框、零圆角、单层硬投影 */
:where([data-star-surface="cel"]) [data-star-card],
[data-star-card][data-star-surface="cel"] {
  overflow: visible;
  isolation: isolate;
  border: 3px solid var(--star-cel-ink);
  border-radius: 0;
  background-color: var(--star-surface);
  background-image: none;
  box-shadow: var(--star-shadow-card);
  transition:
    translate 75ms linear,
    box-shadow 75ms linear;
}

/* 右下角网点只作为分镜纸的材质，不参与布局 */
:where([data-star-surface="cel"]) [data-star-card]::after,
[data-star-card][data-star-surface="cel"]::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 0;
  width: 64px;
  height: 44px;
  pointer-events: none;
  background-image: radial-gradient(
    circle at 1px 1px,
    color-mix(in srgb, var(--star-cel-ink) 18%, transparent) 1px,
    transparent 1.4px
  );
  background-size: 7px 7px;
  opacity: 0.55;
  mask-image: linear-gradient(135deg, transparent 8%, #000 72%);
}

:where([data-star-surface="cel"]) [data-star-card]:hover,
[data-star-card][data-star-surface="cel"]:hover {
  translate: -2px -2px;
  box-shadow: 6px 6px 0 var(--star-cel-ink);
}

:where([data-star-surface="cel"]) [data-star-card]:focus-visible,
[data-star-card][data-star-surface="cel"]:focus-visible {
  outline: 3px solid var(--star-cel-aqua);
  outline-offset: 3px;
}

:where([data-star-surface="cel"]) [data-star-card-header] {
  border-bottom: 3px solid var(--star-cel-ink);
}

:where([data-star-surface="cel"]) [data-star-card-title] {
  font-size: clamp(1.25rem, 4vw, 1.75rem);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

:where([data-star-surface="cel"]) [data-star-card-content] {
  color: var(--star-fg-2);
  font-weight: 700;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

:where([data-star-surface="cel"]) [data-star-card-footer] {
  padding-top: 0.75rem;
  border-top: 3px solid var(--star-cel-ink);
}

/* 按钮：赤色平涂、3px 墨框、4px 硬影、hover 上浮、active 挤压 */
:where([data-star-surface="cel"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):not(.absolute):not(.fixed):not(.sticky) {
  position: relative;
  overflow: hidden;
  border: 3px solid var(--star-cel-ink);
  border-radius: 0;
  box-shadow: 4px 4px 0 var(--star-cel-ink);
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition:
    translate 75ms linear,
    scale 75ms linear,
    box-shadow 75ms linear,
    background-color 75ms linear,
    color 75ms linear;
}

:where([data-star-surface="cel"]) [data-star-button][data-type="primary"] {
  background-color: var(--star-btn-bg, var(--star-cel-red));
  color: var(--star-btn-fg, var(--star-primary-fg));
}

:where([data-star-surface="cel"])
  [data-star-button]:not([data-type="primary"]):not([data-type="danger"]):not(
    [data-danger="true"]
  ):not([data-type="text"]):not([data-type="link"]) {
  background-color: var(--star-surface);
  color: var(--star-cel-ink);
}

:where([data-star-surface="cel"]) [data-star-button][data-type="danger"],
:where([data-star-surface="cel"]) [data-star-button][data-danger="true"] {
  background-color: var(--star-danger);
  color: var(--star-danger-fg);
}

:where([data-star-surface="cel"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])::after {
  content: "";
  position: absolute;
  top: -20%;
  bottom: -20%;
  left: -70%;
  z-index: 0;
  width: 42%;
  pointer-events: none;
  background: linear-gradient(
    105deg,
    transparent,
    color-mix(in srgb, var(--star-cel-white) 30%, transparent),
    transparent
  );
  transform: skewX(-18deg);
  transition: left 300ms linear;
}

:where([data-star-surface="cel"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  translate: 0 -4px;
  box-shadow: 6px 6px 0 var(--star-cel-ink);
}

:where([data-star-surface="cel"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover::after {
  left: 130%;
}

:where([data-star-surface="cel"]) [data-star-button][data-type="primary"]:hover {
  background-color: var(--star-btn-hover, var(--star-cel-red-hover));
  color: var(--star-btn-fg, var(--star-primary-fg));
}

:where([data-star-surface="cel"])
  [data-star-button]:not([data-type="primary"]):not([data-type="danger"]):not(
    [data-danger="true"]
  ):not([data-type="text"]):not([data-type="link"]):hover {
  background-color: color-mix(in srgb, var(--star-cel-sunset) 55%, var(--star-surface));
  color: var(--star-cel-ink);
}

:where([data-star-surface="cel"]) [data-star-button][data-type="danger"]:hover,
:where([data-star-surface="cel"]) [data-star-button][data-danger="true"]:hover {
  background-color: var(--star-danger-hover);
}

:where([data-star-surface="cel"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  translate: 4px 8px;
  scale: 1.1 0.9;
  box-shadow: none;
}

:where([data-star-surface="cel"]) [data-star-button]:focus-visible,
:where([data-star-surface="cel"]) [data-star-tabs-trigger]:focus-visible,
:where([data-star-surface="cel"]) [data-star-tag]:focus-visible {
  outline: 3px solid var(--star-cel-aqua);
  outline-offset: 2px;
}

:where([data-star-surface="cel"]) [data-star-button][data-type="text"],
:where([data-star-surface="cel"]) [data-star-button][data-type="link"] {
  border: 0;
  box-shadow: none;
  font-weight: 900;
  letter-spacing: 0;
  text-transform: none;
}

:where([data-star-surface="cel"]) [data-star-button][data-type="link"] {
  text-decoration: underline;
  text-decoration-thickness: 3px;
  text-underline-offset: 4px;
}

/* 输入：平涂底 + 3px 墨框；聚焦时加一层硬影 */
:where([data-star-surface="cel"]) [data-star-input],
:where([data-star-surface="cel"]) [data-star-select] [role="combobox"] {
  border: 3px solid var(--star-cel-ink);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: inset 2px 2px 0 color-mix(in srgb, var(--star-cel-ink) 7%, transparent);
  font-weight: 700;
  transition: box-shadow 75ms linear, border-color 75ms linear;
}

:where([data-star-surface="cel"]) [data-star-input]::placeholder {
  color: var(--star-fg-3);
  opacity: 1;
  font-weight: 700;
}

:where([data-star-surface="cel"]) [data-star-input]:focus,
:where([data-star-surface="cel"]) [data-star-input]:focus-within,
:where([data-star-surface="cel"]) [data-star-select] [role="combobox"]:focus-visible {
  border-color: var(--star-cel-ink);
  outline: none;
  box-shadow: 4px 4px 0 var(--star-cel-ink);
}

:where([data-star-surface="cel"]) [data-star-tag] {
  border: 3px solid var(--star-cel-ink);
  border-radius: 0;
  box-shadow: 2px 2px 0 var(--star-cel-ink);
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

:where([data-star-surface="cel"]) [data-star-tag][data-shape="pill"] {
  border-radius: 999px;
}

:where([data-star-surface="cel"]) [data-star-tag] {
  translate: none !important;
}

:where([data-star-surface="cel"]) [data-star-tag]:hover {
  box-shadow: 3px 3px 0 var(--star-cel-ink);
}

:where([data-star-surface="cel"]) [data-star-badge]:not([data-dot="true"]) {
  border: 2px solid var(--star-cel-ink);
  border-radius: 999px;
  box-shadow: 2px 2px 0 var(--star-cel-ink);
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

:where([data-star-surface="cel"]) [data-star-badge][data-dot="true"] {
  border: 0;
  box-shadow: none;
}

/* 表格：墨色表头、3px 外框、行 hover 像一帧高亮 */
:where([data-star-surface="cel"]) [data-star-table-scroll] {
  border: 3px solid var(--star-cel-ink);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: var(--star-shadow-card);
}

:where([data-star-surface="cel"]) [data-star-table] {
  border-collapse: collapse;
}

:where([data-star-surface="cel"]) [data-star-table] thead tr,
:where([data-star-surface="cel"]) [data-star-table] tbody tr {
  border-bottom: 0;
}

:where([data-star-surface="cel"]) [data-star-table] th {
  border-bottom: 3px solid var(--star-cel-ink);
  background-color: var(--star-cel-ink);
  color: var(--star-cel-white);
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

:where([data-star-surface="cel"]) [data-star-table] td {
  border-bottom: 2px solid color-mix(in srgb, var(--star-cel-ink) 55%, transparent);
  font-weight: 700;
}

:where([data-star-surface="cel"]) [data-star-table] tbody tr {
  transition: background-color 75ms linear;
}

:where([data-star-surface="cel"]) [data-star-table] tbody tr:hover {
  background-color: color-mix(in srgb, var(--star-cel-sunset) 30%, var(--star-surface));
  color: var(--star-cel-ink);
}

:where([data-star-surface="cel"]) [data-star-table] tbody tr:last-child td {
  border-bottom: 0;
}

/* 浮层：厚墨框 + 无模糊硬影 */
:where([data-star-surface="cel"]) [data-star-popover],
:where([data-star-surface="cel"]) [data-star-dialog-panel],
:where([data-star-surface="cel"]) [data-star-picker-panel],
:where([data-star-surface="cel"]) [data-star-context-menu],
:where([data-star-surface="cel"]) [data-star-toast],
:where([data-star-surface="cel"]) [data-star-accordion][data-variant="bordered"] {
  border: 3px solid var(--star-cel-ink);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: var(--star-shadow-pop);
}

:where([data-star-surface="cel"]) [data-star-toast] {
  border-left-width: 8px;
}

/* 折叠：3px 分隔线，展开项像分镜条 */
:where([data-star-surface="cel"])
  [data-star-accordion]:not([data-variant="ghost"])
  [data-star-accordion-item] {
  border-bottom: 3px solid color-mix(in srgb, var(--star-cel-ink) 42%, transparent);
}

:where([data-star-surface="cel"])
  [data-star-accordion]:not([data-variant="ghost"])
  [data-star-accordion-item]:last-child {
  border-bottom: 0;
}

:where([data-star-surface="cel"]) [data-star-accordion-trigger] {
  padding-inline: 0.75rem;
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: background-color 75ms linear, color 75ms linear;
}

:where([data-star-surface="cel"]) [data-star-accordion-trigger]:hover {
  background-color: color-mix(in srgb, var(--star-cel-sunset) 28%, transparent);
  color: var(--star-cel-ink);
}

:where([data-star-surface="cel"]) [data-star-accordion-content] {
  color: var(--star-fg-2);
  font-weight: 700;
}

/* 标签页：方框标签栏与平涂红色指示块 */
:where([data-star-surface="cel"]) [data-star-tabs-list] {
  border: 3px solid var(--star-cel-ink);
  border-radius: 0;
  background-color: var(--star-surface);
}

:where([data-star-surface="cel"]) [data-star-tabs-trigger] {
  border-radius: 0;
  box-shadow: none;
  font-weight: 900;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

:where([data-star-surface="cel"]) [data-star-tabs-trigger][data-state="active"] {
  color: var(--star-cel-ink);
}

:where([data-star-surface="cel"]) [data-star-tabs-indicator] {
  border: 2px solid var(--star-cel-ink);
  border-radius: 0;
  background-color: var(--star-cel-red);
  box-shadow: 2px 2px 0 var(--star-cel-ink);
}

/* 滚动条：墨色滑块，与平涂界面保持同一套线条 */
@supports not selector(::-webkit-scrollbar) {
  :where([data-star-surface="cel"]) [data-star-scroll],
  :where([data-star-surface="cel"]) [data-star-tabs-list] {
    scrollbar-width: thin;
    scrollbar-color: var(--star-scrollbar-thumb) var(--star-scrollbar-track);
  }
}

:where([data-star-surface="cel"]) [data-star-scroll]::-webkit-scrollbar,
:where([data-star-surface="cel"]) [data-star-tabs-list]::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

:where([data-star-surface="cel"]) [data-star-scroll]::-webkit-scrollbar-track,
:where([data-star-surface="cel"]) [data-star-tabs-list]::-webkit-scrollbar-track {
  background: var(--star-scrollbar-track);
}

:where([data-star-surface="cel"]) [data-star-scroll]::-webkit-scrollbar-thumb,
:where([data-star-surface="cel"]) [data-star-tabs-list]::-webkit-scrollbar-thumb {
  border: 2px solid var(--star-surface);
  border-radius: 0;
  background-color: var(--star-scrollbar-thumb);
  background-clip: padding-box;
}

:where([data-star-surface="cel"]) [data-star-scroll]::-webkit-scrollbar-thumb:hover,
:where([data-star-surface="cel"]) [data-star-tabs-list]::-webkit-scrollbar-thumb:hover {
  background-color: var(--star-scrollbar-thumb-hover);
}

/* 装饰：墨线骨架，只给少数形态上色 */
:where([data-star-surface="cel"]) [data-star-ornament] {
  color: var(--star-cel-ink);
}

:where([data-star-surface="cel"]) [data-star-ornament-svg] {
  filter: drop-shadow(2px 2px 0 color-mix(in srgb, var(--star-cel-ink) 38%, transparent));
}

:where([data-star-surface="cel"]) [data-star-ornament][data-kind="tape"],
:where([data-star-surface="cel"]) [data-star-ornament][data-kind="burst"],
:where([data-star-surface="cel"]) [data-star-ornament][data-kind="sparkle"] {
  color: var(--star-cel-sunset);
}

:where([data-star-surface="cel"]) [data-star-ornament][data-kind="pin"],
:where([data-star-surface="cel"]) [data-star-ornament][data-kind="circle"],
:where([data-star-surface="cel"]) [data-star-ornament][data-kind="stamp"] {
  color: var(--star-cel-red);
}

:where([data-star-surface="cel"]) [data-star-ornament][data-kind="staple"],
:where([data-star-surface="cel"]) [data-star-ornament][data-kind="scribble"],
:where([data-star-surface="cel"]) [data-star-ornament][data-kind="halftone"] {
  color: var(--star-cel-aqua);
}

:where([data-star-surface="cel"]) [data-star-ornament][data-kind="blob"] {
  color: var(--star-cel-grass);
}

:where([data-star-surface="cel"]) [data-star-ornament][data-kind="glint"],
:where([data-star-surface="cel"]) [data-star-ornament][data-kind="torn"] {
  color: var(--star-cel-white);
}

:where([data-star-surface="cel"]) [data-star-ornament][data-kind="grid"],
:where([data-star-surface="cel"]) [data-star-ornament][data-kind="dots"] {
  color: var(--star-cel-ink);
  opacity: 0.32;
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="cel"]) [data-star-card],
  :where([data-star-surface="cel"]) [data-star-button],
  :where([data-star-surface="cel"]) [data-star-tag],
  :where([data-star-surface="cel"]) [data-star-badge],
  :where([data-star-surface="cel"]) [data-star-table] tbody tr,
  :where([data-star-surface="cel"]) [data-star-accordion-trigger] {
    transition: none;
  }

  :where([data-star-surface="cel"]) [data-star-card]:hover,
  :where([data-star-surface="cel"]) [data-star-button]:hover,
  :where([data-star-surface="cel"]) [data-star-button]:active {
    translate: none;
    scale: none;
  }

  :where([data-star-surface="cel"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"])::after {
    display: none;
  }
}

@media (max-width: 360px) {
  :where([data-star-surface="cel"]) [data-star-card],
  [data-star-card][data-star-surface="cel"] {
    box-shadow: none;
  }

  :where([data-star-surface="cel"]) [data-star-card]:hover,
  [data-star-card][data-star-surface="cel"]:hover {
    translate: none;
    box-shadow: none;
  }

  :where([data-star-surface="cel"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):not(.absolute):not(.fixed):not(.sticky) {
    box-shadow: none;
  }

  :where([data-star-surface="cel"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
    translate: none;
  }

  :where([data-star-surface="cel"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
    translate: 0 2px;
    scale: 1 0.92;
  }

  :where([data-star-surface="cel"]) [data-star-table-scroll] {
    box-shadow: none;
  }

  :where([data-star-surface="cel"]) [data-star-popover],
  :where([data-star-surface="cel"]) [data-star-dialog-panel],
  :where([data-star-surface="cel"]) [data-star-picker-panel],
  :where([data-star-surface="cel"]) [data-star-context-menu],
  :where([data-star-surface="cel"]) [data-star-toast],
  :where([data-star-surface="cel"]) [data-star-accordion][data-variant="bordered"] {
    box-shadow: none;
  }

  :where([data-star-surface="cel"]) [data-star-tag],
  :where([data-star-surface="cel"]) [data-star-badge]:not([data-dot="true"]),
  :where([data-star-surface="cel"]) [data-star-tabs-indicator] {
    box-shadow: none;
  }

  :where([data-star-surface="cel"]) [data-star-button]:focus-visible,
  :where([data-star-surface="cel"]) [data-star-input]:focus,
  :where([data-star-surface="cel"]) [data-star-input]:focus-within,
  :where([data-star-surface="cel"]) [data-star-select] [role="combobox"]:focus-visible {
    box-shadow: inset 0 0 0 3px var(--star-ring);
  }

  :where([data-star-surface="cel"]) [data-star-card]:focus-visible,
  [data-star-card][data-star-surface="cel"]:focus-visible,
  :where([data-star-surface="cel"]) [data-star-button]:focus-visible,
  :where([data-star-surface="cel"]) [data-star-tabs-trigger]:focus-visible,
  :where([data-star-surface="cel"]) [data-star-tag]:focus-visible {
    outline-offset: -3px;
  }

  :where([data-star-surface="cel"]) [data-star-ornament] {
    display: none;
  }
}

/* 带角标的图标按钮：解除玻璃/材质层裁切，角标锚在按钮右上角外沿 */
:where([data-star-surface="cel"]) [data-star-button][data-has-badge] {
  overflow: visible !important;
}
`,
});

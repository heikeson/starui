import { defineStylePack } from "../style-pack";
import { CLAY_MATERIAL_ICONS } from "./icons/clay";
import { revealSurfaceTransitionCss } from "../surface-transition-css";

const clayRadius = { xs: 12, sm: 24, md: 28, lg: 32, full: 999 } as const;
const clayFonts = {
  sans: '"Nunito", Quicksand, "Segoe UI", ui-sans-serif, system-ui, sans-serif',
} as const;
const clayMotion = {
  "duration-instant": 180,
  "duration-fast": 220,
  duration: 300,
  "duration-slow": 360,
  ease: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  "ease-out": "cubic-bezier(0.34, 1.56, 0.64, 1)",
  "ease-in": "cubic-bezier(0.34, 1.56, 0.64, 1)",
  "ease-standard": "cubic-bezier(0.34, 1.56, 0.64, 1)",
} as const;

/** 粘土拟态：粉彩、超大圆角、内外双阴影与回弹按压。 */
export const clayStylePack = defineStylePack({
  id: "clay",
  iconStyle: "clay",
  icons: CLAY_MATERIAL_ICONS,
  label: "粘土拟态",
  labelEn: "Claymorphism",
  description: "粉彩粘土、32px 圆角、内外双阴影与弹簧按压",
  descriptionEn: "Pastel clay, 32px radii, dual inner/outer shadows and springy press",
  builtin: true,
  tone: "light",
  transition: {
    effect: "reveal",
    duration: 300,
    css: revealSurfaceTransitionCss,
  },
  design: {
    colors: {
      bg: "#fef3c7",
      surface: "#fffaf2",
      "surface-2": "#fde8c8",
      "surface-3": "#f8d9b0",
      border: "color-mix(in srgb, #7c3f58 10%, transparent)",
      "border-strong": "color-mix(in srgb, #7c3f58 18%, transparent)",
      fg: "#7c3f58",
      "fg-2": "#84506a",
      "fg-3": "#9a6a80",
      primary: "#a84372",
      "primary-hover": "#bb5585",
      "primary-fg": "#fff7fa",
      "primary-soft": "#fde7f1",
      ring: "color-mix(in srgb, #a84372 36%, transparent)",
      danger: "#b84460",
      "danger-hover": "#a33a54",
      "danger-fg": "#fff7fa",
      "danger-ring": "color-mix(in srgb, #b84460 36%, transparent)",
      "danger-soft": "#fbe0e7",
      success: "#2f7d5c",
      "success-soft": "#d7f5e6",
      warning: "#8f6214",
      "warning-soft": "#fdecc2",
      info: "#2f6f8a",
      "info-soft": "#d9f1fb",
      "info-ring": "color-mix(in srgb, #3b7f9c 36%, transparent)",
      "success-hover": "#2f7d5c",
      "success-fg": "#ffffff",
      "success-ring": "color-mix(in srgb, #f8b4d9 30%, transparent)",
      "warning-hover": "#8f6214",
      "warning-fg": "#ffffff",
      "warning-ring": "color-mix(in srgb, #f8b4d9 30%, transparent)",
      "info-hover": "#2f6f8a",
      "info-fg": "#ffffff",
      overlay: "rgb(124 63 88 / 0.34)",
      selection: "color-mix(in srgb, #f8b4d9 46%, transparent)",
      "scrollbar-thumb": "#e7a7c6",
      "scrollbar-thumb-hover": "#d98cb4",
      "scrollbar-track": "#fde8c8",
    },
    radius: clayRadius,
    fonts: clayFonts,
    shadows: {
      raise: "3px 3px 8px rgb(0 0 0 / 0.06), inset 3px 3px 6px rgb(255 255 255 / 0.5), inset -2px -2px 4px rgb(0 0 0 / 0.04)",
    card: "12px 12px 24px rgb(0 0 0 / 0.08), inset 6px 6px 12px rgb(255 255 255 / 0.6), inset -4px -4px 8px rgb(0 0 0 / 0.05)",
      pop: "14px 14px 30px rgb(124 63 88 / 0.16), -6px -6px 16px rgb(255 255 255 / 0.8), inset 4px 4px 10px rgb(255 255 255 / 0.65), inset -4px -4px 10px rgb(124 63 88 / 0.1)",
      float: "18px 18px 36px rgb(124 63 88 / 0.18), -8px -8px 20px rgb(255 255 255 / 0.85), inset 4px 4px 10px rgb(255 255 255 / 0.7), inset -4px -4px 10px rgb(124 63 88 / 0.12)",
    },
    motion: clayMotion,
    vars: {
      "clay-pink": "#f8b4d9",
      "clay-cream": "#fef3c7",
      "clay-mint": "#a7f3d0",
      "clay-lavender": "#c4b5fd",
      "clay-lemon": "#fcd34d",
      "clay-sky": "#b6e9ff",
      "clay-plum": "#7c3f58",
      "clay-white": "#fffaf2",
      "clay-shadow": "rgb(219 112 147 / 0.2)",
      "clay-highlight": "rgb(255 255 255 / 0.8)",
      "clay-page-width": "1120px",
      "clay-section-gap": "96px",
      "clay-card-pad": "32px",
      "clay-element-gap": "24px",
      "clay-density": "airy",
      "clay-hero-radius": "48px",
    },
  },
  css: `
:where([data-star-surface="clay"]) {
  color-scheme: light;
  background-color: var(--star-bg);
  background-image:
    radial-gradient(
      circle at 10% 8%,
      color-mix(in srgb, var(--star-clay-pink) 38%, transparent),
      transparent 36%
    ),
    radial-gradient(
      circle at 92% 12%,
      color-mix(in srgb, var(--star-clay-lavender) 32%, transparent),
      transparent 40%
    ),
    radial-gradient(
      circle at 50% 108%,
      color-mix(in srgb, var(--star-clay-mint) 26%, transparent),
      transparent 44%
    ),
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--star-clay-plum) 5%, transparent) 1px,
      transparent 0
    );
  background-size: 100% 100%, 100% 100%, 100% 100%, 18px 18px;
}

/* 关闭 motion 的通用 transform，让 CSS 的 translate / scale 精确执行粘土按压 */
:where([data-star-surface="clay"]) [data-star-card],
:where([data-star-surface="clay"]) [data-star-button] {
  transform: none !important;
}

:where([data-star-surface="clay"]) ::selection {
  background: var(--star-selection);
  color: var(--star-clay-plum);
}

/* 卡片：奶油到粉彩的斜向渐变、32px 圆角、外阴影 + 双层内阴影 */
:where([data-star-surface="clay"]) [data-star-card],
[data-star-card][data-star-surface="clay"] {
  overflow: hidden;
  isolation: isolate;
  border: 0;
  border-radius: 32px;
  background-color: var(--star-surface);
  background-image: linear-gradient(
    145deg,
    color-mix(in srgb, var(--star-clay-white) 76%, var(--star-clay-cream)),
    color-mix(in srgb, var(--star-clay-cream) 70%, var(--star-clay-lemon))
  );
  box-shadow: var(--star-shadow-card);
  transition:
    translate 300ms var(--star-ease-standard),
    scale 300ms var(--star-ease-standard),
    box-shadow 300ms var(--star-ease-standard);
}

:where([data-star-surface="clay"]) [data-star-card]::before,
[data-star-card][data-star-surface="clay"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(
    circle at 18% 0%,
    rgb(255 255 255 / 0.58),
    transparent 36%
  );
  opacity: 0.8;
}

:where([data-star-surface="clay"]) [data-star-card]:hover,
[data-star-card][data-star-surface="clay"]:hover {
  translate: 0 -4px;
  box-shadow:
    14px 14px 20px color-mix(in srgb, var(--star-clay-pink) 55%, transparent),
    -10px -10px 20px color-mix(in srgb, var(--star-clay-white) 90%, transparent),
    inset 6px 6px 10px color-mix(in srgb, var(--star-clay-white) 45%, transparent),
    inset -6px -6px 10px var(--star-clay-shadow);
}

:where([data-star-surface="clay"]) [data-star-card]:active,
[data-star-card][data-star-surface="clay"]:active {
  translate: 0 4px;
  scale: 0.985;
}

:where([data-star-surface="clay"]) [data-star-card]:focus-visible,
[data-star-card][data-star-surface="clay"]:focus-visible {
  outline: 3px solid var(--star-clay-pink);
  outline-offset: 3px;
}

:where([data-star-surface="clay"]) [data-star-card-header] {
  box-shadow: inset 0 -1px 0 color-mix(in srgb, var(--star-clay-plum) 10%, transparent);
}

:where([data-star-surface="clay"]) [data-star-card-title] {
  color: var(--star-clay-plum);
  font-size: clamp(1.25rem, 4vw, 1.5rem);
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}

:where([data-star-surface="clay"]) [data-star-card-content] {
  color: var(--star-fg-2);
  font-weight: 400;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

:where([data-star-surface="clay"]) [data-star-card-footer] {
  padding-top: 1rem;
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--star-clay-plum) 10%, transparent);
}

/* 按钮：粉色纵向渐变、24px 圆角、四段阴影、按压拉宽压扁 */
:where([data-star-surface="clay"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  border: 0;
  border-radius: 24px;
  background-color: var(--star-primary);
  background-image: linear-gradient(
    180deg,
    color-mix(in srgb, var(--star-clay-white) 34%, var(--star-clay-pink)),
    var(--star-clay-pink)
  );
  color: var(--star-clay-plum);
  font-weight: 700;
  letter-spacing: 0.01em;
  box-shadow:
    8px 8px 16px color-mix(in srgb, var(--star-clay-pink) 50%, transparent),
    -8px -8px 16px var(--star-clay-highlight),
    inset 4px 4px 8px color-mix(in srgb, var(--star-clay-white) 40%, transparent),
    inset -4px -4px 8px var(--star-clay-shadow);
  transform-origin: center bottom;
  transition:
    translate 300ms var(--star-ease-standard),
    scale 300ms var(--star-ease-standard),
    box-shadow 300ms var(--star-ease-standard),
    background-color 300ms var(--star-ease-standard);
}

:where([data-star-surface="clay"])
  [data-star-button]:not([data-type="primary"]):not([data-type="danger"]):not(
    [data-danger="true"]
  ):not([data-type="text"]):not([data-type="link"]) {
  background-color: var(--star-clay-cream);
  background-image: linear-gradient(
    180deg,
    var(--star-clay-white),
    color-mix(in srgb, var(--star-clay-cream) 70%, var(--star-clay-pink))
  );
  color: var(--star-clay-plum);
}

:where([data-star-surface="clay"]) [data-star-button][data-type="danger"],
:where([data-star-surface="clay"]) [data-star-button][data-danger="true"] {
  background-color: var(--star-danger);
  background-image: linear-gradient(
    180deg,
    color-mix(in srgb, var(--star-danger-fg) 22%, var(--star-danger)),
    var(--star-danger)
  );
  color: var(--star-danger-fg);
}

/* 配色槽位：按槽位取状态色，压掉默认粉色渐变，让文字色可读 */
:where([data-star-surface="clay"]) [data-star-button][data-type="primary"][data-color] {
  background-color: var(--star-btn-bg, var(--star-primary));
  background-image: none;
  color: var(--star-btn-fg, var(--star-primary-fg));
}

:where([data-star-surface="clay"])
  [data-star-button][data-type="primary"][data-color]:hover {
  background-color: var(--star-btn-hover, var(--star-primary-hover));
  background-image: none;
}

:where([data-star-surface="clay"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  translate: 0 -4px;
  box-shadow:
    10px 10px 18px color-mix(in srgb, var(--star-clay-pink) 55%, transparent),
    -10px -10px 18px color-mix(in srgb, var(--star-clay-white) 90%, transparent),
    inset 6px 6px 10px color-mix(in srgb, var(--star-clay-white) 45%, transparent),
    inset -6px -6px 10px var(--star-clay-shadow);
}

:where([data-star-surface="clay"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  translate: 0 8px;
  scale: 1.05 0.9;
  box-shadow:
    2px 2px 4px color-mix(in srgb, var(--star-clay-pink) 30%, transparent),
    -2px -2px 4px color-mix(in srgb, var(--star-clay-white) 90%, transparent),
    inset 4px 4px 8px var(--star-clay-shadow);
}

:where([data-star-surface="clay"]) [data-star-button]:focus-visible,
:where([data-star-surface="clay"]) [data-star-tabs-trigger]:focus-visible,
:where([data-star-surface="clay"]) [data-star-tag]:focus-visible {
  outline: 3px solid var(--star-clay-pink);
  outline-offset: 3px;
}

:where([data-star-surface="clay"]) [data-star-button][data-type="primary"]:hover {
  background-color: var(--star-primary-hover);
}

:where([data-star-surface="clay"]) [data-star-button][data-type="text"],
:where([data-star-surface="clay"]) [data-star-button][data-type="link"] {
  border: 0;
  box-shadow: none;
  background-image: none;
  font-weight: 700;
}

:where([data-star-surface="clay"]) [data-star-button][data-type="link"] {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

/* 输入：本身就是凹陷的，聚焦再加深并加粉光环 */
:where([data-star-surface="clay"]) [data-star-input],
:where([data-star-surface="clay"]) [data-star-select] [role="combobox"] {
  border: 0;
  border-radius: 16px;
  background-color: var(--star-surface);
  background-image: linear-gradient(
    180deg,
    color-mix(in srgb, var(--star-clay-plum) 6%, var(--star-clay-white)),
    var(--star-clay-white)
  );
  box-shadow:
    inset 4px 4px 8px rgb(0 0 0 / 0.1),
    inset -4px -4px 8px color-mix(in srgb, var(--star-clay-white) 90%, transparent);
  font-weight: 400;
  transition:
    box-shadow 300ms var(--star-ease-standard),
    border-color 300ms var(--star-ease-standard);
}

:where([data-star-surface="clay"]) [data-star-input]::placeholder {
  color: var(--star-fg-3);
  opacity: 1;
}

:where([data-star-surface="clay"]) [data-star-input]:focus,
:where([data-star-surface="clay"]) [data-star-input]:focus-within,
:where([data-star-surface="clay"]) [data-star-select] [role="combobox"]:focus-visible {
  border-color: transparent;
  outline: none;
  box-shadow:
    inset 6px 6px 12px rgb(0 0 0 / 0.1),
    inset -6px -6px 12px color-mix(in srgb, var(--star-clay-white) 90%, transparent),
    0 0 0 4px color-mix(in srgb, var(--star-clay-pink) 30%, transparent);
}

:where([data-star-surface="clay"]) [data-star-tag] {
  border: 0;
  border-radius: 999px;
  box-shadow:
    inset 2px 2px 3px color-mix(in srgb, var(--star-clay-white) 80%, transparent),
    inset -2px -2px 3px color-mix(in srgb, var(--star-clay-plum) 18%, transparent);
  font-weight: 700;
}

:where([data-star-surface="clay"]) [data-star-tag][data-shape="rect"] {
  border-radius: 16px;
}

:where([data-star-surface="clay"]) [data-star-badge] {
  border: 0;
  border-radius: 999px;
  box-shadow:
    inset 2px 2px 2px color-mix(in srgb, var(--star-clay-white) 80%, transparent),
    inset -2px -2px 2px color-mix(in srgb, var(--star-clay-plum) 16%, transparent);
  font-weight: 700;
}

:where([data-star-surface="clay"]) [data-star-badge][data-dot="true"] {
  box-shadow: none;
}

/* 表格：一整块软糖托盘，行只靠极浅的内缘分隔 */
:where([data-star-surface="clay"]) [data-star-table-scroll] {
  border: 0;
  border-radius: 32px;
  background-color: var(--star-surface);
  background-image: linear-gradient(
    145deg,
    var(--star-clay-white),
    color-mix(in srgb, var(--star-clay-cream) 72%, var(--star-clay-lemon))
  );
  box-shadow: var(--star-shadow-card);
}

:where([data-star-surface="clay"]) [data-star-table] {
  border-collapse: separate;
  border-spacing: 0;
}

:where([data-star-surface="clay"]) [data-star-table] thead tr,
:where([data-star-surface="clay"]) [data-star-table] tbody tr {
  border-bottom: 0;
}

:where([data-star-surface="clay"]) [data-star-table] th {
  border: 0;
  background-color: transparent;
  color: var(--star-clay-plum);
  font-weight: 800;
  box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--star-clay-plum) 12%, transparent);
}

:where([data-star-surface="clay"]) [data-star-table] td {
  border: 0;
  border-top: 1px solid color-mix(in srgb, var(--star-clay-plum) 10%, transparent);
  font-weight: 400;
}

:where([data-star-surface="clay"]) [data-star-table] tbody tr {
  transition: background-color 300ms var(--star-ease-standard);
}

:where([data-star-surface="clay"]) [data-star-table] tbody tr:hover {
  background-color: color-mix(in srgb, var(--star-clay-pink) 20%, transparent);
}

/* 浮层：厚实软边，不切直角 */
:where([data-star-surface="clay"]) [data-star-popover],
:where([data-star-surface="clay"]) [data-star-dialog-panel],
:where([data-star-surface="clay"]) [data-star-picker-panel],
:where([data-star-surface="clay"]) [data-star-context-menu],
:where([data-star-surface="clay"]) [data-star-toast],
:where([data-star-surface="clay"]) [data-star-accordion][data-variant="bordered"] {
  border: 0;
  border-radius: 32px;
  background-color: var(--star-surface);
  background-image: linear-gradient(
    145deg,
    var(--star-clay-white),
    color-mix(in srgb, var(--star-clay-cream) 74%, var(--star-clay-lemon))
  );
  box-shadow: var(--star-shadow-pop);
}

:where([data-star-surface="clay"]) [data-star-toast] {
  border-radius: 24px;
}

/* 折叠：条目之间用内阴影分隔，触发器像一枚可捏的胶囊 */
:where([data-star-surface="clay"]) [data-star-accordion-item] {
  border-bottom: 0;
  box-shadow: inset 0 -1px 0 color-mix(in srgb, var(--star-clay-plum) 10%, transparent);
}

:where([data-star-surface="clay"]) [data-star-accordion-trigger] {
  padding-inline: 0.75rem;
  border-radius: 20px;
  font-weight: 700;
  transition: background-color 300ms var(--star-ease-standard);
}

:where([data-star-surface="clay"]) [data-star-accordion-trigger]:hover {
  background-color: color-mix(in srgb, var(--star-clay-pink) 26%, transparent);
  color: var(--star-clay-plum);
}

:where([data-star-surface="clay"]) [data-star-accordion-content] {
  color: var(--star-fg-2);
  font-weight: 400;
  line-height: 1.6;
}

/* 标签页：凹陷托盘 + 凸起指示块 */
:where([data-star-surface="clay"]) [data-star-tabs-list] {
  border: 0;
  border-radius: 24px;
  background-color: var(--star-clay-cream);
  box-shadow:
    inset 4px 4px 8px rgb(0 0 0 / 0.08),
    inset -4px -4px 8px color-mix(in srgb, var(--star-clay-white) 80%, transparent);
}

:where([data-star-surface="clay"]) [data-star-tabs-trigger] {
  border-radius: 18px;
  box-shadow: none;
  font-weight: 700;
}

:where([data-star-surface="clay"]) [data-star-tabs-indicator] {
  border-radius: 18px;
  background-color: var(--star-clay-white);
  box-shadow:
    3px 3px 7px color-mix(in srgb, var(--star-clay-plum) 14%, transparent),
    -3px -3px 7px color-mix(in srgb, var(--star-clay-white) 80%, transparent);
}

:where([data-star-surface="clay"]) [data-star-tag] {
  translate: none !important;
}

:where([data-star-surface="clay"]) [data-star-tag]:hover {
  box-shadow:
    inset 2px 2px 3px color-mix(in srgb, var(--star-clay-white) 80%, transparent),
    inset -2px -2px 3px color-mix(in srgb, var(--star-clay-plum) 18%, transparent);
}

/* 滚动条：粉色圆滑块，轨道留在奶油底上 */
@supports not selector(::-webkit-scrollbar) {
  :where([data-star-surface="clay"]) [data-star-scroll],
  :where([data-star-surface="clay"]) [data-star-tabs-list] {
    scrollbar-width: thin;
    scrollbar-color: var(--star-scrollbar-thumb) var(--star-scrollbar-track);
  }
}

:where([data-star-surface="clay"]) [data-star-scroll]::-webkit-scrollbar,
:where([data-star-surface="clay"]) [data-star-tabs-list]::-webkit-scrollbar {
  width: 12px;
  height: 12px;
}

:where([data-star-surface="clay"]) [data-star-scroll]::-webkit-scrollbar-track,
:where([data-star-surface="clay"]) [data-star-tabs-list]::-webkit-scrollbar-track {
  background: var(--star-scrollbar-track);
}

:where([data-star-surface="clay"]) [data-star-scroll]::-webkit-scrollbar-thumb,
:where([data-star-surface="clay"]) [data-star-tabs-list]::-webkit-scrollbar-thumb {
  border: 3px solid transparent;
  border-radius: 999px;
  background-color: var(--star-scrollbar-thumb);
  background-clip: padding-box;
}

:where([data-star-surface="clay"]) [data-star-scroll]::-webkit-scrollbar-thumb:hover,
:where([data-star-surface="clay"]) [data-star-tabs-list]::-webkit-scrollbar-thumb:hover {
  background-color: var(--star-scrollbar-thumb-hover);
}

/* 装饰：像贴上去的软糖片，统一轻微投影 */
:where([data-star-surface="clay"]) [data-star-ornament] {
  color: var(--star-clay-plum);
  filter: drop-shadow(
    2px 3px 4px color-mix(in srgb, var(--star-clay-plum) 18%, transparent)
  );
}

:where([data-star-surface="clay"]) [data-star-ornament][data-kind="tape"],
:where([data-star-surface="clay"]) [data-star-ornament][data-kind="burst"],
:where([data-star-surface="clay"]) [data-star-ornament][data-kind="sparkle"] {
  color: var(--star-clay-lemon);
}

:where([data-star-surface="clay"]) [data-star-ornament][data-kind="pin"],
:where([data-star-surface="clay"]) [data-star-ornament][data-kind="circle"],
:where([data-star-surface="clay"]) [data-star-ornament][data-kind="stamp"] {
  color: var(--star-clay-pink);
}

:where([data-star-surface="clay"]) [data-star-ornament][data-kind="staple"],
:where([data-star-surface="clay"]) [data-star-ornament][data-kind="scribble"],
:where([data-star-surface="clay"]) [data-star-ornament][data-kind="halftone"],
:where([data-star-surface="clay"]) [data-star-ornament][data-kind="grid"] {
  color: var(--star-clay-lavender);
}

:where([data-star-surface="clay"]) [data-star-ornament][data-kind="blob"] {
  color: var(--star-clay-mint);
}

:where([data-star-surface="clay"]) [data-star-ornament][data-kind="speed"] {
  color: var(--star-clay-sky);
}

:where([data-star-surface="clay"]) [data-star-ornament][data-kind="glint"],
:where([data-star-surface="clay"]) [data-star-ornament][data-kind="torn"] {
  color: var(--star-clay-white);
}

:where([data-star-surface="clay"]) [data-star-ornament][data-kind="dots"] {
  color: var(--star-clay-plum);
  opacity: 0.4;
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="clay"]) [data-star-card],
  :where([data-star-surface="clay"]) [data-star-button],
  :where([data-star-surface="clay"]) [data-star-input],
  :where([data-star-surface="clay"]) [data-star-select] [role="combobox"],
  :where([data-star-surface="clay"]) [data-star-table] tbody tr,
  :where([data-star-surface="clay"]) [data-star-accordion-trigger] {
    transition: none;
  }

  :where([data-star-surface="clay"]) [data-star-card]:hover,
  :where([data-star-surface="clay"]) [data-star-card]:active,
  :where([data-star-surface="clay"]) [data-star-button]:hover,
  :where([data-star-surface="clay"]) [data-star-button]:active {
    translate: none;
    scale: none;
  }

  :where([data-star-surface="clay"]) [data-star-ornament] {
    animation: none;
  }
}

@media (max-width: 360px) {
  :where([data-star-surface="clay"]) [data-star-card],
  [data-star-card][data-star-surface="clay"] {
    border-radius: 24px;
    box-shadow:
      inset 4px 4px 8px color-mix(in srgb, var(--star-clay-white) 60%, transparent),
      inset -3px -3px 6px rgb(0 0 0 / 0.05);
  }

  :where([data-star-surface="clay"]) [data-star-card]:hover,
  [data-star-card][data-star-surface="clay"]:hover {
    box-shadow:
      inset 4px 4px 8px color-mix(in srgb, var(--star-clay-white) 60%, transparent),
      inset -3px -3px 6px rgb(0 0 0 / 0.05);
  }

  :where([data-star-surface="clay"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
    box-shadow:
      inset 4px 4px 8px color-mix(in srgb, var(--star-clay-white) 40%, transparent),
      inset -4px -4px 8px var(--star-clay-shadow);
  }

  :where([data-star-surface="clay"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
    box-shadow:
      inset 5px 5px 10px color-mix(in srgb, var(--star-clay-white) 45%, transparent),
      inset -5px -5px 10px var(--star-clay-shadow);
  }

  :where([data-star-surface="clay"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
    translate: 0 4px;
    scale: 1 0.9;
    box-shadow:
      inset 3px 3px 6px var(--star-clay-shadow),
      inset -3px -3px 6px color-mix(in srgb, var(--star-clay-white) 90%, transparent);
  }

  :where([data-star-surface="clay"]) [data-star-table-scroll],
  :where([data-star-surface="clay"]) [data-star-popover],
  :where([data-star-surface="clay"]) [data-star-dialog-panel],
  :where([data-star-surface="clay"]) [data-star-picker-panel],
  :where([data-star-surface="clay"]) [data-star-context-menu] {
    border-radius: 24px;
  }

  :where([data-star-surface="clay"]) [data-star-table-scroll],
  :where([data-star-surface="clay"]) [data-star-popover],
  :where([data-star-surface="clay"]) [data-star-dialog-panel],
  :where([data-star-surface="clay"]) [data-star-picker-panel],
  :where([data-star-surface="clay"]) [data-star-context-menu],
  :where([data-star-surface="clay"]) [data-star-toast],
  :where([data-star-surface="clay"]) [data-star-accordion][data-variant="bordered"] {
    box-shadow:
      inset 4px 4px 10px color-mix(in srgb, var(--star-clay-white) 65%, transparent),
      inset -4px -4px 10px color-mix(in srgb, var(--star-clay-plum) 10%, transparent);
  }

  :where([data-star-surface="clay"]) [data-star-tabs-indicator] {
    box-shadow:
      inset 2px 2px 4px color-mix(in srgb, var(--star-clay-plum) 14%, transparent),
      inset -2px -2px 4px color-mix(in srgb, var(--star-clay-white) 80%, transparent);
  }

  :where([data-star-surface="clay"]) [data-star-button]:focus-visible,
  :where([data-star-surface="clay"]) [data-star-input]:focus,
  :where([data-star-surface="clay"]) [data-star-input]:focus-within,
  :where([data-star-surface="clay"]) [data-star-select] [role="combobox"]:focus-visible {
    box-shadow:
      inset 4px 4px 8px rgb(0 0 0 / 0.1),
      inset -4px -4px 8px color-mix(in srgb, var(--star-clay-white) 90%, transparent),
      inset 0 0 0 3px color-mix(in srgb, var(--star-clay-pink) 42%, transparent);
  }

  :where([data-star-surface="clay"]) [data-star-card]:focus-visible,
  [data-star-card][data-star-surface="clay"]:focus-visible,
  :where([data-star-surface="clay"]) [data-star-button]:focus-visible,
  :where([data-star-surface="clay"]) [data-star-tabs-trigger]:focus-visible,
  :where([data-star-surface="clay"]) [data-star-tag]:focus-visible {
    outline-offset: -3px;
  }

  :where([data-star-surface="clay"]) [data-star-ornament] {
    display: none;
  }
}
`,
});

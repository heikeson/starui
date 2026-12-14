import { defineStylePack } from "../style-pack";
import { GEOMETRIC_MATERIAL_ICONS } from "./icons/geometric";

const geometricRadius = { xs: 0, sm: 0, md: 0, lg: 0, full: 999 } as const;
const geometricFonts = {
  sans: '"Inter", "Helvetica Neue", Arial, ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, "SFMono-Regular", Consolas, monospace',
} as const;

/** 几何大胆：纯白海报、三原色块、直角、超粗紧排标题与硬切交互。 */
export const geometricStylePack = defineStylePack({
  id: "geometric",
  iconStyle: "geometric",
  icons: GEOMETRIC_MATERIAL_ICONS,
  label: "几何大胆",
  labelEn: "Geometric Bold",
  description: "纯白海报、三原色块、直角与超粗紧排标题",
  descriptionEn: "Pure white poster, primary color blocks, right angles and heavy tight titles",
  builtin: true,
  tone: "light",
  transition: { effect: "none" },
  design: {
    colors: {
      bg: "#ffffff",
      surface: "#ffffff",
      "surface-2": "#f2f2f2",
      "surface-3": "#e6e6e6",
      border: "#000000",
      "border-strong": "#000000",
      fg: "#000000",
      "fg-2": "#1a1a1a",
      "fg-3": "#5c5c5c",
      primary: "#ff0000",
      "primary-hover": "#000000",
      "primary-fg": "#ffffff",
      "primary-soft": "#ffe5e5",
      ring: "#0000ff",
      danger: "#ff0000",
      "danger-hover": "#000000",
      "danger-fg": "#ffffff",
      "danger-ring": "#ff0000",
      "danger-soft": "#ffe5e5",
      success: "#0000ff",
      "success-soft": "#e5e5ff",
      warning: "#6c3b00",
      "warning-soft": "#ffff00",
      info: "#0000ff",
      "info-soft": "#e5e5ff",
      "info-ring": "#0000ff",
      "success-hover": "#000000",
      "success-fg": "#ffffff",
      "success-ring": "#0000ff",
      "warning-hover": "#000000",
      "warning-fg": "#ffffff",
      "warning-ring": "#6c3b00",
      "info-hover": "#000000",
      "info-fg": "#ffffff",
      overlay: "rgb(0 0 0 / 0.55)",
      selection: "#ffff00",
      "scrollbar-thumb": "#000000",
      "scrollbar-thumb-hover": "#ff0000",
      "scrollbar-track": "#ffffff",
    },
    radius: geometricRadius,
    fonts: geometricFonts,
    shadows: {
      raise: "none",
      card: "none",
      pop: "none",
      float: "none",
    },
    motion: {
      "duration-instant": 120,
      "duration-fast": 120,
      duration: 120,
      "duration-slow": 160,
    },
    vars: {
      "geo-black": "#000000",
      "geo-white": "#ffffff",
      "geo-red": "#ff0000",
      "geo-blue": "#0000ff",
      "geo-yellow": "#ffff00",
      "geo-ochre": "#6c3b00",
      "geo-display": '"Inter", "Helvetica Neue", Arial, sans-serif',
    },
  },
  css: `
/* 海报底：纯白画布。黑圆固定从顶栏下方开始，避免遮住顶部交互控件。 */
:where([data-star-surface="geometric"]) {
  color-scheme: light;
  background-color: var(--star-bg);
  background-image:
    repeating-linear-gradient(
      90deg,
      color-mix(in srgb, var(--star-geo-black) 5%, transparent) 0 1px,
      transparent 1px 8.333%
    ),
    repeating-linear-gradient(
      0deg,
      color-mix(in srgb, var(--star-geo-black) 4%, transparent) 0 1px,
      transparent 1px 96px
    ),
    radial-gradient(
      circle 128px at 102% calc(var(--star-shell-header, 4rem) + 8rem),
      var(--star-geo-black) 0 99.5%,
      transparent 100%
    ),
    radial-gradient(
      circle at -6% 108%,
      var(--star-geo-red) 0 10%,
      transparent 10.2%
    ),
    radial-gradient(
      circle at 104% 104%,
      var(--star-geo-yellow) 0 8%,
      transparent 8.2%
    );
  background-repeat: repeat, repeat, no-repeat, no-repeat, no-repeat;
  background-size: 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%;
}

:where([data-star-surface="geometric"]) ::selection {
  background: var(--star-selection);
  color: var(--star-geo-black);
}

/* 海报是静止的：按住时的弹簧缩放不参与，只保留 active 的 4px 偏移 */
:where([data-star-surface="geometric"]) [data-star-card][data-star-motion],
:where([data-star-surface="geometric"]) [data-star-button][data-star-motion] {
  transform: none !important;
}

:where([data-star-surface="geometric"]) [data-star-tag][data-star-motion] {
  translate: none !important;
}

/* 标题：900 字重、负字距、紧行高，字块本身就是形状 */
:where([data-star-surface="geometric"]) [data-star-card-title] {
  overflow-wrap: anywhere;
  font-family: var(--star-geo-display);
  font-size: clamp(1.25rem, 2.2vw + 0.7rem, 2.5rem);
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.035em;
  text-transform: uppercase;
}

:where([data-star-surface="geometric"]) [data-star-card-content] {
  font-weight: 500;
  line-height: 1.5;
}

/* 卡片：直角、2px 黑框、无阴影；hover 旋转 1 度并把角标染红 */
:where([data-star-surface="geometric"]) [data-star-card],
[data-star-card][data-star-surface="geometric"] {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 2px solid var(--star-geo-black);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: none;
  transition:
    rotate 120ms var(--star-ease-standard),
    border-color 120ms var(--star-ease-standard);
}

/* 角标：右上红色方形标记；缩略卡上按比例收窄，避免遮住内容 */
:where([data-star-surface="geometric"]) [data-star-card]::before,
[data-star-card][data-star-surface="geometric"]::before {
  content: "";
  position: absolute;
  top: 0.625rem;
  right: 0.625rem;
  z-index: 0;
  width: clamp(0.75rem, 12%, 1rem);
  aspect-ratio: 1;
  border: 1px solid var(--star-geo-black);
  background-color: var(--star-geo-red);
  pointer-events: none;
}

:where([data-star-surface="geometric"]) [data-star-card]:hover,
[data-star-card][data-star-surface="geometric"]:hover {
  rotate: -1deg;
  border-color: var(--star-geo-black);
}

:where([data-star-surface="geometric"]) [data-star-card-header] {
  position: relative;
  padding-right: 3rem;
}

:where([data-star-surface="geometric"]) [data-star-card-footer] {
  border-top: 2px solid var(--star-geo-black);
}

/* 浮层：直角黑框，顶部一条纯色色带；不用柔和投影 */
:where([data-star-surface="geometric"]) [data-star-popover],
:where([data-star-surface="geometric"]) [data-star-popover-body],
:where([data-star-surface="geometric"]) [data-star-dialog-panel],
:where([data-star-surface="geometric"]) [data-star-picker-panel],
:where([data-star-surface="geometric"]) [data-star-context-menu],
:where([data-star-surface="geometric"]) [data-star-toast],
:where([data-star-surface="geometric"]) [data-star-accordion][data-variant="bordered"],
:where([data-star-surface="geometric"]) [data-star-calendar] {
  border: 2px solid var(--star-geo-black);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: none;
}

:where([data-star-surface="geometric"]) [data-star-dialog-panel] {
  border-top-width: 10px;
  border-top-color: var(--star-geo-red);
}

:where([data-star-surface="geometric"]) [data-star-popover-body] {
  border-top-width: 6px;
  border-top-color: var(--star-geo-blue);
}

:where([data-star-surface="geometric"]) [data-star-toast] {
  border-left-width: 8px;
  border-left-color: var(--star-geo-yellow);
}

:where([data-star-surface="geometric"]) [data-star-context-menu] {
  border-left-width: 8px;
  border-left-color: var(--star-geo-black);
}

/* 按钮：纯黑填充、白字、直角、2px 同色描边；hover 黑白反转，active 右下偏移 */
:where([data-star-surface="geometric"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  border: 2px solid var(--star-geo-black);
  border-radius: 0;
  background-color: var(--star-btn-bg, var(--star-geo-black));
  color: var(--star-btn-fg, var(--star-geo-white));
  box-shadow: none;
  font-family: var(--star-geo-display);
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition:
    background-color 120ms var(--star-ease-standard),
    color 120ms var(--star-ease-standard),
    translate 120ms var(--star-ease-standard);
}

:where([data-star-surface="geometric"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  background-color: var(--star-btn-hover, var(--star-geo-white));
  border-color: var(--star-geo-black);
  color: var(--star-btn-fg, var(--star-geo-black));
}

:where([data-star-surface="geometric"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  background-color: var(--star-geo-red);
  border-color: var(--star-geo-black);
  color: var(--star-geo-white);
  translate: 4px 4px;
}

:where([data-star-surface="geometric"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"],
:where([data-star-surface="geometric"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"] {
  border-color: var(--star-geo-black);
  background-color: var(--star-geo-red);
  color: var(--star-geo-white);
}

:where([data-star-surface="geometric"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"]:hover,
:where([data-star-surface="geometric"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"]:hover {
  background-color: var(--star-geo-yellow);
  color: var(--star-geo-ochre);
}

:where([data-star-surface="geometric"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"]:active,
:where([data-star-surface="geometric"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"]:active {
  background-color: var(--star-geo-blue);
  color: var(--star-geo-white);
}

:where([data-star-surface="geometric"]) [data-star-button][data-type="text"] {
  border: 0;
  border-radius: 0;
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

:where([data-star-surface="geometric"]) [data-star-button][data-type="link"] {
  border: 0;
  border-radius: 0;
  font-weight: 900;
  letter-spacing: 0.04em;
  text-decoration-thickness: 3px;
  text-underline-offset: 4px;
}

:where([data-star-surface="geometric"]) [data-star-button]:focus-visible {
  outline: 3px solid var(--star-geo-blue);
  outline-offset: 3px;
}

/* 输入：白底黑框直角；聚焦时底部压一条黄色块 */
:where([data-star-surface="geometric"]) [data-star-input],
:where([data-star-surface="geometric"]) [data-star-select] [role="combobox"] {
  border: 2px solid var(--star-geo-black);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: none;
  font-weight: 700;
  transition:
    border-color 120ms var(--star-ease-standard),
    box-shadow 120ms var(--star-ease-standard);
}

:where([data-star-surface="geometric"]) [data-star-input]:focus,
:where([data-star-surface="geometric"]) [data-star-input]:focus-within,
:where([data-star-surface="geometric"]) [data-star-select] [role="combobox"]:focus-visible {
  border-color: var(--star-geo-black);
  outline: 3px solid var(--star-geo-blue);
  outline-offset: 2px;
  box-shadow: inset 0 -4px 0 var(--star-geo-yellow);
}

:where([data-star-surface="geometric"]) [data-star-input][data-status="error"],
:where([data-star-surface="geometric"])
  [data-star-select]
  [role="combobox"][data-status="error"] {
  border-color: var(--star-geo-red);
}

:where([data-star-surface="geometric"]) [data-star-input][data-status="warning"],
:where([data-star-surface="geometric"])
  [data-star-select]
  [role="combobox"][data-status="warning"] {
  border-color: var(--star-geo-ochre);
}

:where([data-star-surface="geometric"]) [data-star-input][data-status="success"],
:where([data-star-surface="geometric"])
  [data-star-select]
  [role="combobox"][data-status="success"] {
  border-color: var(--star-geo-blue);
}

/* 标签与徽标：直角色块；胶囊形仍保留全圆 */
:where([data-star-surface="geometric"]) [data-star-tag] {
  border: 2px solid var(--star-geo-black);
  border-radius: 0;
  box-shadow: none;
  font-family: var(--star-geo-display);
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

:where([data-star-surface="geometric"]) [data-star-tag][data-shape="pill"],
:where([data-star-surface="geometric"]) [data-star-badge] {
  border-radius: var(--star-radius-full);
}

:where([data-star-surface="geometric"]) [data-star-badge] {
  border: 2px solid var(--star-geo-black);
  box-shadow: none;
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

:where([data-star-surface="geometric"]) [data-star-badge][data-dot="true"] {
  border-width: 0;
}

/* 表格：黑表头白字、2px 黑网格、悬停整行变红 */
:where([data-star-surface="geometric"]) [data-star-table-scroll] {
  border: 2px solid var(--star-geo-black);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: none;
}

:where([data-star-surface="geometric"]) [data-star-table] {
  border-collapse: collapse;
}

:where([data-star-surface="geometric"]) [data-star-table] th {
  border: 2px solid var(--star-geo-black);
  background-color: var(--star-geo-black);
  color: var(--star-geo-white);
  font-family: var(--star-geo-display);
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

:where([data-star-surface="geometric"]) [data-star-table] td {
  border: 1px solid var(--star-geo-black);
  font-weight: 500;
}

:where([data-star-surface="geometric"]) [data-star-table] tbody tr:hover {
  background-color: var(--star-geo-red);
  color: var(--star-geo-white);
}

:where([data-star-surface="geometric"]) [data-star-table] tbody tr:hover a {
  color: var(--star-geo-white);
}

/* 折叠：直角、2px 黑线，展开项用红色竖条标记 */
:where([data-star-surface="geometric"]) [data-star-accordion] [data-state] {
  border-bottom: 2px solid var(--star-geo-black);
}

:where([data-star-surface="geometric"]) [data-star-accordion-trigger] {
  font-family: var(--star-geo-display);
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: background-color 120ms var(--star-ease-standard);
}

:where([data-star-surface="geometric"]) [data-star-accordion-trigger]:hover {
  background-color: var(--star-geo-yellow);
  color: var(--star-geo-ochre);
}

:where([data-star-surface="geometric"])
  [data-star-accordion]
  [data-star-accordion-trigger][data-state="open"] {
  box-shadow: inset 6px 0 0 var(--star-geo-red);
}

/* 标签页：直角，选中项是纯黄色块 */
:where([data-star-surface="geometric"]) [data-star-tabs-list] {
  border-bottom: 2px solid var(--star-geo-black);
  border-radius: 0;
  background-color: transparent;
}

:where([data-star-surface="geometric"])
  [data-star-tabs][data-variant="segmented"]
  [data-star-tabs-list],
:where([data-star-surface="geometric"]) [data-star-tabs][data-variant="card"] [data-star-tabs-list] {
  border: 2px solid var(--star-geo-black);
  border-radius: 0;
  background-color: var(--star-surface-2);
}

:where([data-star-surface="geometric"]) [data-star-tabs-list] button {
  border-radius: 0;
  font-family: var(--star-geo-display);
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

:where([data-star-surface="geometric"]) [data-star-tabs-indicator] {
  border-radius: 0;
  background-color: var(--star-geo-yellow);
  box-shadow: inset 0 0 0 2px var(--star-geo-black);
}

:where([data-star-surface="geometric"])
  [data-star-tabs][data-variant="line"]
  [data-star-tabs-list]
  [data-state="active"] {
  border-bottom-width: 4px;
  border-bottom-color: var(--star-geo-red);
}

/* 滚动条：方形黑滑块、白轨道 */
@supports not selector(::-webkit-scrollbar) {
  :where([data-star-surface="geometric"]) [data-star-scroll] {
    scrollbar-width: thin;
    scrollbar-color: var(--star-scrollbar-thumb) var(--star-scrollbar-track);
  }
}

:where([data-star-surface="geometric"]) [data-star-scroll]::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

:where([data-star-surface="geometric"]) [data-star-scroll]::-webkit-scrollbar-track {
  background: var(--star-scrollbar-track);
}

:where([data-star-surface="geometric"]) [data-star-scroll]::-webkit-scrollbar-thumb {
  border: 2px solid var(--star-scrollbar-track);
  border-radius: 0;
  background-color: var(--star-scrollbar-thumb);
}

:where([data-star-surface="geometric"]) [data-star-scroll]::-webkit-scrollbar-thumb:hover,
:where([data-star-surface="geometric"]) [data-star-scroll]::-webkit-scrollbar-thumb:active {
  background-color: var(--star-scrollbar-thumb-hover);
}

/* 装饰：只保留圆、爆发、网格、闪光与速度线，全部用三原色 */
:where([data-star-surface="geometric"]) [data-star-ornament] {
  filter: none;
}

:where([data-star-surface="geometric"]) [data-star-ornament-svg] {
  display: block;
  width: 100%;
  height: 100%;
}

:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="circle"] {
  color: var(--star-geo-black);
}

:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="burst"] {
  color: var(--star-geo-red);
}

:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="grid"] {
  color: var(--star-geo-blue);
  opacity: 0.5;
}

:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="sparkle"],
:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="glint"] {
  color: var(--star-geo-yellow);
}

:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="blob"] {
  color: var(--star-geo-blue);
}

:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="speed"] {
  color: var(--star-geo-black);
}

:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="tape"],
:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="pin"],
:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="staple"],
:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="scribble"],
:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="halftone"],
:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="stamp"],
:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="torn"],
:where([data-star-surface="geometric"]) [data-star-ornament][data-kind="dots"] {
  display: none;
}

@media (max-width: 360px) {
  :where([data-star-surface="geometric"]) [data-star-card-title] {
    font-size: 1.2rem;
    letter-spacing: -0.02em;
  }

  :where([data-star-surface="geometric"]) [data-star-card]:hover,
  [data-star-card][data-star-surface="geometric"]:hover {
    rotate: 0deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="geometric"]) [data-star-card],
  :where([data-star-surface="geometric"]) [data-star-button],
  :where([data-star-surface="geometric"]) [data-star-input],
  :where([data-star-surface="geometric"]) [data-star-select] [role="combobox"],
  :where([data-star-surface="geometric"]) [data-star-accordion-trigger] {
    transition: none;
  }

  :where([data-star-surface="geometric"]) [data-star-card]:hover {
    rotate: 0deg;
  }

  :where([data-star-surface="geometric"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
    translate: none;
  }

  :where([data-star-surface="geometric"]) [data-star-ornament],
  :where([data-star-surface="geometric"]) [data-star-ornament-svg] {
    animation: none !important;
  }
}

/* 几何语言不做弹性过冲：星星直接落位。描线保留，一笔画出与几何线条一致 */
:where([data-star-surface="geometric"]) [data-star-rate-item][data-pop="true"] {
  animation: none !important;
}
`,
});

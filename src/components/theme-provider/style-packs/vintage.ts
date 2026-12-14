import { defineStylePack } from "../style-pack";
import { VINTAGE_MATERIAL_ICONS } from "./icons/vintage";
import { revealSurfaceTransitionCss } from "../surface-transition-css";

const vintageRadius = { xs: 3, sm: 4, md: 4, lg: 4, full: 999 } as const;
const vintageFonts = {
  sans: '"Inter", "Courier New", "Songti SC", ui-sans-serif, system-ui, sans-serif',
  mono: '"Courier New", ui-monospace, "SFMono-Regular", Consolas, monospace',
} as const;

/** 复古怀旧：泛黄纸面、棕褐油墨、粗边框、全大写衬线标题与绝对静止的版面。 */
export const vintageStylePack = defineStylePack({
  id: "vintage",
  iconStyle: "vintage",
  icons: VINTAGE_MATERIAL_ICONS,
  label: "复古怀旧",
  labelEn: "Vintage",
  description: "泛黄纸纹、棕褐油墨、衬线大写标题与邮戳标签",
  descriptionEn: "Yellowed paper grain, sepia ink, serif uppercase titles and postmark tags",
  builtin: true,
  tone: "light",
  transition: {
    effect: "reveal",
    duration: 300,
    css: revealSurfaceTransitionCss,
  },
  design: {
    colors: {
      bg: "#f5e6d3",
      surface: "#faf0e2",
      "surface-2": "#f0e0c9",
      "surface-3": "#e6d2b6",
      border: "color-mix(in srgb, #8b4513 25%, transparent)",
      "border-strong": "color-mix(in srgb, #8b4513 40%, transparent)",
      fg: "#6b3410",
      "fg-2": "#8b4513",
      "fg-3": "#a9744a",
      primary: "#8b4513",
      "primary-hover": "#6b3410",
      "primary-fg": "#faf0e2",
      "primary-soft": "#ead6b8",
      ring: "color-mix(in srgb, #8b4513 35%, transparent)",
      danger: "#c94c4c",
      "danger-hover": "#a83a3a",
      "danger-fg": "#faf0e2",
      "danger-ring": "color-mix(in srgb, #c94c4c 35%, transparent)",
      "danger-soft": "#f0d0c8",
      success: "#2e4a3f",
      "success-soft": "#d8e0d6",
      warning: "#a97a1f",
      "warning-soft": "#efe2b8",
      info: "#3f6b5a",
      "info-soft": "#d5e2dc",
      "info-ring": "color-mix(in srgb, #3f6b5a 35%, transparent)",
      "success-hover": "#000000",
      "success-fg": "#f5e6d3",
      "success-ring": "color-mix(in srgb, #2e4a3f 35%, transparent)",
      "warning-hover": "#926a1b",
      "warning-fg": "#f5e6d3",
      "warning-ring": "color-mix(in srgb, #a97a1f 35%, transparent)",
      "info-hover": "#2e4d41",
      "info-fg": "#f5e6d3",
      overlay: "rgb(59 35 16 / 0.45)",
      selection: "color-mix(in srgb, #d4a373 40%, transparent)",
      "scrollbar-thumb": "#b58f66",
      "scrollbar-thumb-hover": "#8b4513",
      "scrollbar-track": "#f0e0c9",
    },
    radius: vintageRadius,
    fonts: vintageFonts,
    shadows: {
      raise: "none",
      card: "none",
      pop: "none",
      float: "none",
    },
    motion: {
      "duration-instant": 150,
      "duration-fast": 200,
      duration: 300,
      "duration-slow": 360,
    },
    vars: {
      "vintage-sepia": "#8b4513",
      "vintage-cream": "#f5e6d3",
      "vintage-lifted": "#faf0e2",
      "vintage-brick": "#c94c4c",
      "vintage-forest": "#2e4a3f",
      "vintage-sand": "#d4a373",
      "vintage-olive": "#816904",
      "vintage-serif": 'Playfair Display, Georgia, "Songti SC", "STSong", serif',
      "vintage-body": '"Inter", "Courier New", "Songti SC", system-ui, sans-serif',
    },
  },
  css: `
/* 纸面：细纤维、油墨颗粒与两处缓慢氧化的色斑 */
:where([data-star-surface="vintage"]) {
  color-scheme: light;
  background-color: var(--star-bg);
  background-image:
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--star-vintage-sepia) 7%, transparent) 1px,
      transparent 0
    ),
    repeating-linear-gradient(
      0deg,
      color-mix(in srgb, var(--star-vintage-sepia) 2.2%, transparent) 0 1px,
      transparent 1px 4px
    ),
    repeating-linear-gradient(
      90deg,
      color-mix(in srgb, var(--star-vintage-sepia) 1.4%, transparent) 0 1px,
      transparent 1px 9px
    ),
    radial-gradient(
      ellipse at 12% 8%,
      color-mix(in srgb, var(--star-vintage-sand) 14%, transparent),
      transparent 38%
    ),
    radial-gradient(
      ellipse at 88% 92%,
      color-mix(in srgb, var(--star-vintage-olive) 8%, transparent),
      transparent 42%
    );
  background-size: 5px 5px, 100% 4px, 100% 100%, 100% 100%, 100% 100%;
}

:where([data-star-surface="vintage"]) ::selection {
  background: var(--star-selection);
}

/* 旧纸张不会浮起：卡片、按钮、标签都锁死位移与缩放 */
:where([data-star-surface="vintage"]) [data-star-card],
[data-star-card][data-star-surface="vintage"],
:where([data-star-surface="vintage"]) [data-star-button],
:where([data-star-surface="vintage"]) [data-star-tag],
:where([data-star-surface="vintage"]) [data-star-badge] {
  transform: none !important;
  translate: none !important;
  scale: none !important;
  rotate: none !important;
}

/* 卡片：奶油纸、2px 棕褐描边、4px 圆角、无阴影；hover 只加深描边 */
:where([data-star-surface="vintage"]) [data-star-card],
[data-star-card][data-star-surface="vintage"] {
  border: 2px solid var(--star-border);
  border-radius: var(--star-radius-md);
  background-color: var(--star-surface);
  background-image:
    repeating-linear-gradient(
      0deg,
      transparent 0 5px,
      color-mix(in srgb, var(--star-vintage-sepia) 2.5%, transparent) 5px 6px
    ),
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--star-vintage-sepia) 4%, transparent) 1px,
      transparent 0
    );
  background-size: 100% 6px, 7px 7px;
  box-shadow: none;
  transition:
    border-color 300ms var(--star-ease-out),
    background-color 300ms var(--star-ease-out);
}

:where([data-star-surface="vintage"]) [data-star-card]:hover,
[data-star-card][data-star-surface="vintage"]:hover {
  border-color: var(--star-border-strong);
  background-color: color-mix(in srgb, var(--star-surface) 94%, var(--star-vintage-sand));
}

:where([data-star-surface="vintage"]) [data-star-card-header] {
  border-bottom: 1px dashed var(--star-border);
}

:where([data-star-surface="vintage"]) [data-star-card-footer] {
  border-top: 1px dashed var(--star-border);
}

/* 标题：Playfair 风格的衬线、全大写、0.16em 字距 */
:where([data-star-surface="vintage"]) [data-star-card-title] {
  overflow-wrap: anywhere;
  font-family: var(--star-vintage-serif);
  font-size: clamp(1rem, 1.1vw + 0.8rem, 1.6rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

:where([data-star-surface="vintage"]) [data-star-card-content] {
  font-family: var(--star-vintage-body);
  line-height: 1.65;
}

/* 浮层：同样平铺在纸上，只靠 2px 棕褐描边分层 */
:where([data-star-surface="vintage"]) [data-star-popover],
:where([data-star-surface="vintage"]) [data-star-popover-body],
:where([data-star-surface="vintage"]) [data-star-dialog-panel],
:where([data-star-surface="vintage"]) [data-star-picker-panel],
:where([data-star-surface="vintage"]) [data-star-context-menu],
:where([data-star-surface="vintage"]) [data-star-toast],
:where([data-star-surface="vintage"]) [data-star-accordion][data-variant="bordered"],
:where([data-star-surface="vintage"]) [data-star-calendar] {
  border: 2px solid var(--star-border-strong);
  border-radius: var(--star-radius-md);
  background-color: var(--star-surface);
  box-shadow: none;
}

:where([data-star-surface="vintage"]) [data-star-dialog-panel] {
  border-top-width: 6px;
  border-top-color: var(--star-vintage-forest);
}

:where([data-star-surface="vintage"]) [data-star-toast] {
  border-left-width: 6px;
  border-left-color: var(--star-vintage-brick);
}

/* 按钮：棕褐填充、2px 同色描边、4px 圆角、全大写宽字距；hover 加深，active 改描边 */
:where([data-star-surface="vintage"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  border: 2px solid var(--star-vintage-sepia);
  border-radius: var(--star-radius-md);
  background-color: var(--star-primary);
  box-shadow: none;
  font-family: var(--star-vintage-body);
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transition:
    background-color 300ms var(--star-ease-out),
    border-color 300ms var(--star-ease-out),
    color 300ms var(--star-ease-out);
}

:where([data-star-surface="vintage"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):not(
    [data-type="primary"]
  ):not([data-type="danger"]):not([data-danger="true"]) {
  background-color: var(--star-surface);
  color: var(--star-vintage-sepia);
}

:where([data-star-surface="vintage"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  background-color: var(--star-primary-hover);
  border-color: var(--star-primary-hover);
  color: var(--star-primary-fg);
}

:where([data-star-surface="vintage"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  background-color: transparent;
  border-color: var(--star-vintage-sepia);
  color: var(--star-vintage-sepia);
}

:where([data-star-surface="vintage"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"],
:where([data-star-surface="vintage"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"] {
  border-color: var(--star-vintage-brick);
  background-color: var(--star-danger);
  color: var(--star-danger-fg);
}

:where([data-star-surface="vintage"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"]:hover,
:where([data-star-surface="vintage"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"]:hover {
  border-color: var(--star-danger-hover);
  background-color: var(--star-danger-hover);
}

:where([data-star-surface="vintage"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"]:active,
:where([data-star-surface="vintage"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"]:active {
  border-color: var(--star-vintage-brick);
  background-color: transparent;
  color: var(--star-vintage-brick);
}

:where([data-star-surface="vintage"]) [data-star-button][data-type="text"] {
  border: 0;
  border-radius: var(--star-radius-md);
  font-family: var(--star-vintage-body);
  letter-spacing: 0.02em;
}

:where([data-star-surface="vintage"]) [data-star-button][data-type="link"] {
  border: 0;
  border-radius: 0;
  font-family: var(--star-vintage-body);
  letter-spacing: 0.02em;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

:where([data-star-surface="vintage"]) [data-star-button]:focus-visible {
  outline: 2px solid var(--star-vintage-sepia);
  outline-offset: 2px;
}

/* 输入：奶油纸内陷、2px 描边、聚焦时加一圈棕褐压印 */
:where([data-star-surface="vintage"]) [data-star-input],
:where([data-star-surface="vintage"]) [data-star-select] [role="combobox"] {
  border: 2px solid var(--star-border);
  border-radius: var(--star-radius-md);
  background-color: var(--star-bg);
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--star-vintage-sepia) 10%, transparent);
  font-family: var(--star-vintage-body);
  transition:
    border-color 300ms var(--star-ease-out),
    box-shadow 300ms var(--star-ease-out);
}

:where([data-star-surface="vintage"]) [data-star-input]:focus,
:where([data-star-surface="vintage"]) [data-star-input]:focus-within,
:where([data-star-surface="vintage"]) [data-star-select] [role="combobox"]:focus-visible {
  border-color: var(--star-vintage-sepia);
  outline: none;
  box-shadow:
    inset 0 0 0 1px var(--star-vintage-sepia),
    0 0 0 3px color-mix(in srgb, var(--star-vintage-sepia) 18%, transparent);
}

:where([data-star-surface="vintage"]) [data-star-input][data-status="error"],
:where([data-star-surface="vintage"])
  [data-star-select]
  [role="combobox"][data-status="error"] {
  border-color: var(--star-danger);
}

:where([data-star-surface="vintage"]) [data-star-input][data-status="warning"],
:where([data-star-surface="vintage"])
  [data-star-select]
  [role="combobox"][data-status="warning"] {
  border-color: var(--star-warning);
}

:where([data-star-surface="vintage"]) [data-star-input][data-status="success"],
:where([data-star-surface="vintage"])
  [data-star-select]
  [role="combobox"][data-status="success"] {
  border-color: var(--star-success);
}

/* 标签与徽标：邮戳式全圆角、全大写、内阴影压印 */
:where([data-star-surface="vintage"]) [data-star-tag] {
  border-width: 2px;
  border-radius: var(--star-radius-full);
  box-shadow: inset 0 1px 0 color-mix(in srgb, #ffffff 30%, transparent);
  font-family: var(--star-vintage-body);
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

:where([data-star-surface="vintage"]) [data-star-tag][data-color="default"] {
  border-color: var(--star-vintage-olive);
  background-color: var(--star-vintage-olive);
  color: var(--star-vintage-cream);
}

:where([data-star-surface="vintage"]) [data-star-tag][data-color="danger"] {
  border-color: var(--star-vintage-brick);
  background-color: var(--star-vintage-brick);
  color: var(--star-vintage-cream);
}

:where([data-star-surface="vintage"]) [data-star-tag][data-shape="rect"] {
  border-radius: var(--star-radius-xs);
}

:where([data-star-surface="vintage"]) [data-star-badge] {
  border-width: 2px;
  border-radius: var(--star-radius-full);
  box-shadow: inset 0 1px 0 color-mix(in srgb, #ffffff 30%, transparent);
  font-family: var(--star-vintage-body);
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

:where([data-star-surface="vintage"]) [data-star-badge][data-dot="true"] {
  border-width: 0;
  box-shadow: none;
}

:where([data-star-surface="vintage"]) [data-star-badge]:not([data-dot="true"]) {
  border-color: var(--star-vintage-olive);
  background-color: var(--star-vintage-olive);
  color: var(--star-vintage-cream);
}

/* 表格：票券式双线表头、虚线分隔与沙色行底 */
:where([data-star-surface="vintage"]) [data-star-table-scroll] {
  border: 2px solid var(--star-border);
  border-radius: var(--star-radius-md);
  background-color: var(--star-surface);
  box-shadow: none;
}

:where([data-star-surface="vintage"]) [data-star-table] {
  border-collapse: collapse;
}

:where([data-star-surface="vintage"]) [data-star-table] th {
  border-bottom: 2px solid var(--star-border-strong);
  background-color: color-mix(in srgb, var(--star-surface) 80%, var(--star-vintage-sand));
  font-family: var(--star-vintage-serif);
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

:where([data-star-surface="vintage"]) [data-star-table] td {
  border-bottom: 1px solid var(--star-border);
}

:where([data-star-surface="vintage"]) [data-star-table] tbody tr:nth-child(even) {
  background-color: color-mix(in srgb, var(--star-vintage-sand) 8%, transparent);
}

:where([data-star-surface="vintage"]) [data-star-table] tbody tr:hover {
  background-color: color-mix(in srgb, var(--star-vintage-sand) 18%, transparent);
}

/* 折叠：衬线大写触发器，展开项用森林绿强调 */
:where([data-star-surface="vintage"]) [data-star-accordion] [data-state] {
  border-bottom: 1px solid var(--star-border);
}

:where([data-star-surface="vintage"]) [data-star-accordion-trigger] {
  font-family: var(--star-vintage-serif);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition:
    background-color 300ms var(--star-ease-out),
    color 300ms var(--star-ease-out);
}

:where([data-star-surface="vintage"]) [data-star-accordion-trigger]:hover {
  background-color: color-mix(in srgb, var(--star-vintage-sand) 12%, transparent);
}

:where([data-star-surface="vintage"])
  [data-star-accordion]
  [data-star-accordion-trigger][data-state="open"] {
  color: var(--star-vintage-forest);
}

:where([data-star-surface="vintage"]) [data-star-accordion-content] {
  line-height: 1.65;
}

/* 标签页：下划线式 2px 棕褐规则线，选中块像印刷色块 */
:where([data-star-surface="vintage"]) [data-star-tabs-list] {
  border-bottom: 2px solid var(--star-border);
  border-radius: 0;
  background-color: transparent;
}

:where([data-star-surface="vintage"])
  [data-star-tabs][data-variant="segmented"]
  [data-star-tabs-list],
:where([data-star-surface="vintage"]) [data-star-tabs][data-variant="card"] [data-star-tabs-list] {
  border: 2px solid var(--star-border);
  border-radius: var(--star-radius-md);
  background-color: var(--star-surface-2);
}

:where([data-star-surface="vintage"]) [data-star-tabs-list] button {
  font-family: var(--star-vintage-serif);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

:where([data-star-surface="vintage"]) [data-star-tabs-indicator] {
  border-radius: 2px;
  background-color: color-mix(in srgb, var(--star-vintage-sand) 35%, var(--star-surface));
  box-shadow: inset 0 -3px 0 var(--star-vintage-sepia);
}

:where([data-star-surface="vintage"])
  [data-star-tabs][data-variant="line"]
  [data-star-tabs-list]
  [data-state="active"] {
  border-bottom-width: 2px;
  border-bottom-color: var(--star-vintage-sepia);
}

/* 滚动条：方头棕褐滑块，轨道是浅一档的奶油纸 */
@supports not selector(::-webkit-scrollbar) {
  :where([data-star-surface="vintage"]) [data-star-scroll] {
    scrollbar-width: thin;
    scrollbar-color: var(--star-scrollbar-thumb) var(--star-scrollbar-track);
  }
}

:where([data-star-surface="vintage"]) [data-star-scroll]::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

:where([data-star-surface="vintage"]) [data-star-scroll]::-webkit-scrollbar-track {
  background: var(--star-scrollbar-track);
}

:where([data-star-surface="vintage"]) [data-star-scroll]::-webkit-scrollbar-thumb {
  border: 2px solid var(--star-scrollbar-track);
  border-radius: 0;
  background-color: var(--star-scrollbar-thumb);
}

:where([data-star-surface="vintage"]) [data-star-scroll]::-webkit-scrollbar-thumb:hover,
:where([data-star-surface="vintage"]) [data-star-scroll]::-webkit-scrollbar-thumb:active {
  background-color: var(--star-scrollbar-thumb-hover);
}

/* 装饰：只留下胶带、图钉、订书钉、手写圈、邮戳、撕边与点阵 */
:where([data-star-surface="vintage"]) [data-star-ornament] {
  filter: none;
}

:where([data-star-surface="vintage"]) [data-star-ornament-svg] {
  display: block;
  width: 100%;
  height: 100%;
}

:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="tape"] {
  color: var(--star-vintage-sand);
  opacity: 0.85;
}

:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="pin"] {
  color: var(--star-vintage-brick);
}

:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="staple"] {
  color: var(--star-vintage-sepia);
  opacity: 0.7;
}

:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="scribble"] {
  color: var(--star-vintage-brick);
  opacity: 0.65;
}

:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="circle"] {
  color: var(--star-vintage-brick);
  opacity: 0.55;
}

:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="stamp"] {
  color: var(--star-vintage-olive);
  opacity: 0.8;
}

:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="torn"] {
  color: var(--star-vintage-sand);
  opacity: 0.8;
}

:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="dots"] {
  color: var(--star-vintage-sepia);
  opacity: 0.35;
}

:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="burst"],
:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="halftone"],
:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="speed"],
:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="sparkle"],
:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="glint"],
:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="blob"],
:where([data-star-surface="vintage"]) [data-star-ornament][data-kind="grid"] {
  display: none;
}

@media (max-width: 360px) {
  :where([data-star-surface="vintage"]) [data-star-card-title] {
    font-size: 0.95rem;
    letter-spacing: 0.08em;
  }

  :where([data-star-surface="vintage"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
    letter-spacing: 0.08em;
  }
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="vintage"]) [data-star-card],
  :where([data-star-surface="vintage"]) [data-star-button],
  :where([data-star-surface="vintage"]) [data-star-input],
  :where([data-star-surface="vintage"]) [data-star-select] [role="combobox"],
  :where([data-star-surface="vintage"]) [data-star-accordion-trigger] {
    transition: none;
  }

  :where([data-star-surface="vintage"]) [data-star-ornament],
  :where([data-star-surface="vintage"]) [data-star-ornament-svg] {
    animation: none !important;
  }
}
`,
});

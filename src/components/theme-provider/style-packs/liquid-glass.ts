import { defineStylePack } from "../style-pack";
import { LIQUID_GLASS_MATERIAL_ICONS } from "./icons/liquid-glass";

const liquidGlassDesign = {
  colors: {
    bg: "#F3F2ED",
    surface: "#FCFCFA",
    "surface-2": "#EAF1EE",
    "surface-3": "#DDE8E4",
    border: "rgb(32 41 41 / 0.12)",
    "border-strong": "rgb(32 41 41 / 0.22)",
    fg: "#202929",
    "fg-2": "#4C5A58",
    "fg-3": "#5F6D6A",
    primary: "#557B79",
    "primary-hover": "#456967",
    "primary-fg": "#F7FFFD",
    "primary-soft": "#E4EFEB",
    ring: "rgb(85 123 121 / 0.42)",
    danger: "#B4554A",
    "danger-hover": "#9C463C",
    "danger-fg": "#FFF9F7",
    "danger-ring": "rgb(180 85 74 / 0.36)",
    "danger-soft": "#F8E7E3",
    success: "#3F7A5E",
    "success-soft": "#E3F1E9",
    warning: "#9A6B24",
    "warning-soft": "#F7EEDC",
    info: "#3F6F86",
    "info-soft": "#E4EFF3",
    "info-ring": "rgb(63 111 134 / 0.34)",
    overlay: "rgb(19 37 41 / 0.46)",
    selection: "color-mix(in srgb, #557B79 24%, transparent)",
    "scrollbar-thumb": "rgb(32 41 41 / 0.24)",
    "scrollbar-thumb-hover": "rgb(32 41 41 / 0.42)",
    "scrollbar-track": "transparent",
  },
  radius: { xs: 8, sm: 14, md: 20, lg: 24, full: 999 },
  fonts: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", ui-sans-serif, system-ui, sans-serif',
    mono: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
  },
  shadows: {
    raise: "0 1px 2px rgb(19 37 41 / 0.06), inset 0 1px 0 rgb(255 255 255 / 0.6)",
    card: "0 1px 2px rgb(19 37 41 / 0.04), 0 10px 30px -20px rgb(19 37 41 / 0.24)",
    pop: "0 8px 24px rgb(19 37 41 / 0.12), inset 0 1px 0 rgb(255 255 255 / 0.72)",
    float: "0 16px 40px rgb(19 37 41 / 0.18), inset 0 1px 0 rgb(255 255 255 / 0.78)",
  },
  motion: {
    "duration-instant": 110,
    "duration-fast": 110,
    duration: 180,
    "duration-slow": 420,
    "ease-out": "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  vars: {
    "glass-scene": "#25414A",
    "glass-mist": "#E4EFEB",
    "glass-glint": "rgb(255 255 255 / 0.72)",
    "glass-tint": "rgb(239 245 242 / 0.86)",
    "glass-focus": "#557B79",
    "glass-edge": "rgb(255 255 255 / 0.58)",
    "glass-shadow": "rgb(19 37 41 / 0.18)",
    "glass-blur": "22px",
    "glass-radius-menu": "28px",
    "glass-display-tracking": "-0.045em",
    "glass-spring": "cubic-bezier(0.2, 1.3, 0.4, 1)",
    "content-width": "70rem",
    "section-gap": "5.5rem",
    "card-padding": "1.5rem",
    "element-gap": "1rem",
    density: "comfortable",
  },
} as const;

const liquidGlassDarkDesign = {
  colors: {
    bg: "#0D1A1E",
    surface: "#142428",
    "surface-2": "#1B3035",
    "surface-3": "#244046",
    border: "rgb(255 255 255 / 0.12)",
    "border-strong": "rgb(255 255 255 / 0.22)",
    fg: "#F1F7F5",
    "fg-2": "#C3D3CF",
    "fg-3": "#93A8A4",
    primary: "#9FD8D2",
    "primary-hover": "#B9E7E2",
    "primary-fg": "#07201E",
    "primary-soft": "#1A3A39",
    ring: "rgb(159 216 210 / 0.44)",
    danger: "#F08C7E",
    "danger-hover": "#F6A79B",
    "danger-fg": "#2A0F0B",
    "danger-ring": "rgb(240 140 126 / 0.4)",
    "danger-soft": "#3B1D18",
    success: "#8FD3AE",
    "success-soft": "#183327",
    warning: "#E7C07A",
    "warning-soft": "#342A17",
    info: "#8CC8DD",
    "info-soft": "#17313A",
    "info-ring": "rgb(140 200 221 / 0.4)",
    overlay: "rgb(3 10 12 / 0.68)",
    selection: "color-mix(in srgb, #9FD8D2 30%, transparent)",
    "scrollbar-thumb": "rgb(255 255 255 / 0.22)",
    "scrollbar-thumb-hover": "rgb(255 255 255 / 0.4)",
    "scrollbar-track": "transparent",
  },
  radius: { xs: 8, sm: 14, md: 20, lg: 24, full: 999 },
  fonts: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", ui-sans-serif, system-ui, sans-serif',
    mono: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
  },
  shadows: {
    raise: "0 1px 2px rgb(0 0 0 / 0.35), inset 0 1px 0 rgb(255 255 255 / 0.14)",
    card: "0 1px 2px rgb(0 0 0 / 0.3), 0 14px 34px -22px rgb(0 0 0 / 0.7)",
    pop: "0 8px 24px rgb(0 0 0 / 0.34), inset 0 1px 0 rgb(255 255 255 / 0.16)",
    float: "0 16px 40px rgb(0 0 0 / 0.44), inset 0 1px 0 rgb(255 255 255 / 0.2)",
  },
  motion: {
    "duration-instant": 110,
    "duration-fast": 110,
    duration: 180,
    "duration-slow": 420,
    "ease-out": "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  vars: {
    "glass-scene": "#25414A",
    "glass-mist": "#173A3D",
    "glass-glint": "rgb(255 255 255 / 0.28)",
    "glass-tint": "rgb(18 38 42 / 0.82)",
    "glass-focus": "#9FD8D2",
    "glass-edge": "rgb(255 255 255 / 0.3)",
    "glass-shadow": "rgb(0 0 0 / 0.4)",
    "glass-blur": "26px",
    "glass-radius-menu": "28px",
    "glass-display-tracking": "-0.045em",
    "glass-spring": "cubic-bezier(0.2, 1.3, 0.4, 1)",
    "content-width": "70rem",
    "section-gap": "5.5rem",
    "card-padding": "1.5rem",
    "element-gap": "1rem",
    density: "comfortable",
  },
} as const;

/** 液态玻璃：纸面舞台、实色阅读卡、胶囊玻璃控件与 SVG 边缘折射。 */
export const liquidGlassStylePack = defineStylePack({
  id: "liquid-glass",
  iconStyle: "liquid-glass",
  icons: LIQUID_GLASS_MATERIAL_ICONS,
  label: "液态玻璃",
  description: "纸面舞台、实色阅读卡、边缘折射与按压回弹",
  builtin: true,
  tone: "both",
  transition: { effect: "crossfade", duration: 280 },
  design: liquidGlassDesign,
  darkDesign: liquidGlassDarkDesign,
  css: `
:where([data-star-surface="liquid-glass"]) {
  color-scheme: light;
  background-color: var(--star-bg);
  background-image:
    radial-gradient(
      90rem 44rem at 12% -12%,
      color-mix(in srgb, var(--star-glass-scene) 16%, transparent),
      transparent 62%
    ),
    radial-gradient(
      70rem 36rem at 92% 8%,
      color-mix(in srgb, var(--star-glass-mist) 70%, transparent),
      transparent 58%
    ),
    repeating-linear-gradient(
      0deg,
      color-mix(in srgb, var(--star-fg) 4%, transparent) 0 1px,
      transparent 1px 44px
    ),
    repeating-linear-gradient(
      90deg,
      color-mix(in srgb, var(--star-fg) 4%, transparent) 0 1px,
      transparent 1px 44px
    );
  background-size: 100% 100%, 100% 100%, 44px 44px, 44px 44px;
  background-attachment: fixed;
}

:where([data-star-surface="liquid-glass"]).dark,
:where([data-star-surface="liquid-glass"])[data-theme="dark"],
:where(.dark) :where([data-star-surface="liquid-glass"]),
:where([data-theme="dark"]) :where([data-star-surface="liquid-glass"]) {
  color-scheme: dark;
}

:where([data-star-surface="liquid-glass"]) ::selection {
  background: var(--star-selection);
}

/* 正文卡是稳定实色面：不折射、不位移，只用一条顶部受光与轻投影分层 */
:where([data-star-surface="liquid-glass"]) [data-star-card],
[data-star-card][data-star-surface="liquid-glass"] {
  --star-card-pad: clamp(1rem, 0.75rem + 1vw, 1.5rem);
  min-width: 0;
  overflow: clip;
  isolation: isolate;
  transform: none !important;
  border: 1px solid var(--star-border);
  border-radius: var(--star-radius-lg);
  background-color: var(--star-surface);
  background-image: linear-gradient(
    180deg,
    color-mix(in srgb, var(--star-glass-glint) 10%, transparent),
    transparent 32%
  );
  box-shadow: var(--star-shadow-card);
  transition:
    border-color var(--star-duration) var(--star-ease-out),
    box-shadow var(--star-duration) var(--star-ease-out),
    background-color var(--star-duration) var(--star-ease-out);
}

:where([data-star-surface="liquid-glass"]) [data-star-card]:hover,
[data-star-card][data-star-surface="liquid-glass"]:hover {
  border-color: var(--star-border-strong);
  box-shadow: var(--star-shadow-pop);
}

:where([data-star-surface="liquid-glass"]) [data-star-card-title] {
  overflow-wrap: anywhere;
  font-size: clamp(1.125rem, 1rem + 0.35vw, 1.375rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

:where([data-star-surface="liquid-glass"]) [data-star-card-header] {
  border-bottom: 1px solid var(--star-border);
  padding-bottom: 0.75rem;
}

:where([data-star-surface="liquid-glass"]) [data-star-page-header-title] {
  font-weight: 500;
  letter-spacing: -0.035em;
}

:where([data-star-surface="liquid-glass"]) [data-star-card-content] {
  color: var(--star-fg-2);
  font-size: 0.875rem;
  line-height: 1.55;
}

:where([data-star-surface="liquid-glass"]) [data-star-card-footer] {
  color: var(--star-fg-3);
  font-size: 0.75rem;
  letter-spacing: 0.025em;
}

/* 玻璃按钮：低浓度表面 + 1px 定向高光 + 背景模糊，SVG 滤镜只弯折边缘层 */
:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 44px;
  transform: none !important;
  border: 1px solid color-mix(in srgb, var(--star-glass-glint) 52%, var(--star-border));
  border-radius: var(--star-radius-full);
  background-color: color-mix(in srgb, var(--star-glass-tint) 48%, transparent);
  color: var(--star-fg);
  box-shadow:
    inset 0 1px 0 var(--star-glass-glint),
    inset 1px 0 0 color-mix(in srgb, var(--star-glass-glint) 48%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--star-glass-scene) 20%, transparent),
    0 8px 24px var(--star-glass-shadow);
  -webkit-backdrop-filter: blur(var(--star-glass-blur)) saturate(1.3);
  backdrop-filter: blur(var(--star-glass-blur)) saturate(1.3);
  font-weight: 500;
  letter-spacing: -0.005em;
  transition:
    scale var(--star-duration-slow) var(--star-glass-spring),
    background-color var(--star-duration) var(--star-ease-out),
    border-color var(--star-duration) var(--star-ease-out),
    box-shadow var(--star-duration) var(--star-ease-out),
    color var(--star-duration) var(--star-ease-out);
}

:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])::before {
  content: "";
  position: absolute;
  inset: -1px;
  z-index: -1;
  pointer-events: none;
  border-radius: inherit;
  background:
    linear-gradient(
      135deg,
      color-mix(in srgb, var(--star-glass-glint) 42%, transparent),
      transparent 34%
    ),
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--star-glass-mist) 22%, transparent),
      transparent 70%
    );
  filter: url(#star-liquid-refraction);
  opacity: 0.9;
}

:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  border-color: color-mix(in srgb, var(--star-glass-glint) 76%, var(--star-border));
  background-color: color-mix(in srgb, var(--star-glass-tint) 62%, transparent);
  box-shadow:
    inset 0 1px 0 var(--star-glass-glint),
    inset 1px 0 0 color-mix(in srgb, var(--star-glass-glint) 64%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--star-glass-scene) 24%, transparent),
    0 10px 28px var(--star-glass-shadow);
}

:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  scale: 0.96;
  transition-duration: 110ms, 110ms, 110ms, 110ms, 110ms;
}

:where([data-star-surface="liquid-glass"]) [data-star-button][data-type="primary"] {
  border-color: color-mix(in srgb, var(--star-glass-glint) 46%, transparent);
  background-color: var(--star-primary);
  color: var(--star-primary-fg);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--star-glass-glint) 82%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--star-primary) 42%, transparent),
    0 8px 24px var(--star-glass-shadow);
}

:where([data-star-surface="liquid-glass"]) [data-star-button][data-type="primary"]:hover {
  background-color: var(--star-primary-hover);
}

:where([data-star-surface="liquid-glass"]) [data-star-button][data-type="danger"],
:where([data-star-surface="liquid-glass"]) [data-star-button][data-danger="true"] {
  border-color: color-mix(in srgb, var(--star-danger) 34%, transparent);
  background-color: var(--star-danger);
  color: var(--star-danger-fg);
}

:where([data-star-surface="liquid-glass"]) [data-star-button][data-type="danger"]:hover,
:where([data-star-surface="liquid-glass"]) [data-star-button][data-danger="true"]:hover {
  background-color: var(--star-danger-hover);
}

:where([data-star-surface="liquid-glass"]) [data-star-button][data-type="text"],
:where([data-star-surface="liquid-glass"]) [data-star-button][data-type="link"] {
  transform: none !important;
  transition:
    background-color var(--star-duration) var(--star-ease-out),
    color var(--star-duration) var(--star-ease-out);
}

/* 胶囊输入：深墨文字、静态边缘高光、独立高对比焦点环 */
:where([data-star-surface="liquid-glass"]) [data-star-input],
:where([data-star-surface="liquid-glass"]) [data-star-select] [role="combobox"] {
  min-height: 44px;
  border: 1px solid color-mix(in srgb, var(--star-glass-glint) 46%, var(--star-border));
  border-radius: var(--star-radius-full);
  background-color: color-mix(in srgb, var(--star-glass-tint) 58%, transparent);
  color: var(--star-fg);
  box-shadow:
    inset 0 1px 0 var(--star-glass-glint),
    inset 0 -1px 0 color-mix(in srgb, var(--star-glass-scene) 16%, transparent),
    0 8px 24px -20px var(--star-glass-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(1.2);
  backdrop-filter: blur(18px) saturate(1.2);
  transition:
    border-color var(--star-duration) var(--star-ease-out),
    box-shadow var(--star-duration) var(--star-ease-out),
    background-color var(--star-duration) var(--star-ease-out);
}

:where([data-star-surface="liquid-glass"]) [data-star-input]::placeholder {
  color: var(--star-fg-3);
  opacity: 1;
}

:where([data-star-surface="liquid-glass"]) [data-star-input]:focus,
:where([data-star-surface="liquid-glass"]) [data-star-input]:focus-within,
:where([data-star-surface="liquid-glass"])
  [data-star-select]
  [role="combobox"]:focus-visible {
  outline: none;
  border-color: var(--star-glass-focus);
  box-shadow:
    0 0 0 2px var(--star-bg),
    0 0 0 4px var(--star-ring),
    inset 0 1px 0 var(--star-glass-glint),
    0 10px 28px -22px var(--star-glass-shadow);
}

:where([data-star-surface="liquid-glass"]) [data-star-input][data-status="error"],
:where([data-star-surface="liquid-glass"])
  [data-star-select]
  [role="combobox"][data-status="error"] {
  border-color: var(--star-danger);
}

:where([data-star-surface="liquid-glass"]) [data-star-input][data-status="warning"],
:where([data-star-surface="liquid-glass"])
  [data-star-select]
  [role="combobox"][data-status="warning"] {
  border-color: var(--star-warning);
}

:where([data-star-surface="liquid-glass"]) [data-star-input][data-status="success"],
:where([data-star-surface="liquid-glass"])
  [data-star-select]
  [role="combobox"][data-status="success"] {
  border-color: var(--star-success);
}

/* 标签与徽标：保留语义色，只把底片换成薄玻璃 */
:where([data-star-surface="liquid-glass"]) [data-star-tag],
:where([data-star-surface="liquid-glass"]) [data-star-badge] {
  translate: none !important;
  border-width: 1px;
  border-color: color-mix(in srgb, currentColor 26%, transparent);
  background-color: color-mix(in srgb, currentColor 12%, var(--star-glass-tint));
  box-shadow: inset 0 1px 0 var(--star-glass-glint);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.025em;
}

:where([data-star-surface="liquid-glass"]) [data-star-tag][data-shape="rect"] {
  border-radius: var(--star-radius-xs);
}

/* 表格留在实色阅读面上，滚动条只作用于内部滚动容器 */
:where([data-star-surface="liquid-glass"]) [data-star-table] {
  min-width: 0;
  color: var(--star-fg-2);
}

:where([data-star-surface="liquid-glass"]) [data-star-table-scroll] {
  min-width: 0;
  border: 1px solid var(--star-border);
  border-radius: var(--star-radius-lg);
  background-color: var(--star-surface);
  box-shadow: var(--star-shadow-card);
}

:where([data-star-surface="liquid-glass"]) [data-star-table] th {
  border-bottom: 1px solid var(--star-border);
  background-color: color-mix(in srgb, var(--star-glass-mist) 42%, transparent);
  color: var(--star-fg-3);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.025em;
  text-transform: uppercase;
}

:where([data-star-surface="liquid-glass"]) [data-star-table] td {
  border-bottom: 1px solid var(--star-border);
}

:where([data-star-surface="liquid-glass"]) [data-star-table] tbody tr {
  transition: background-color var(--star-duration) var(--star-ease-out);
}

:where([data-star-surface="liquid-glass"]) [data-star-table] tbody tr:hover {
  background-color: color-mix(in srgb, var(--star-primary) 6%, transparent);
}

:where([data-star-surface="liquid-glass"]) [data-star-table] tbody tr[data-state="selected"] {
  background-color: var(--star-primary-soft);
}

/* 浮层：短内容用更不透明的灰绿着色玻璃，长内容仍由实色卡承载 */
:where([data-star-surface="liquid-glass"]) [data-star-popover] {
  border: 0;
  background: transparent;
  box-shadow: none;
}

:where([data-star-surface="liquid-glass"]) [data-star-popover-body],
:where([data-star-surface="liquid-glass"]) [data-star-dialog-panel],
:where([data-star-surface="liquid-glass"]) [data-star-picker-panel],
:where([data-star-surface="liquid-glass"]) [data-star-toast],
:where([data-star-surface="liquid-glass"]) [data-star-context-menu] {
  border: 1px solid var(--star-glass-edge);
  border-radius: var(--star-glass-radius-menu);
  background-color: var(--star-glass-tint);
  color: var(--star-fg);
  box-shadow: var(--star-shadow-float);
  -webkit-backdrop-filter: blur(24px) saturate(1.4);
  backdrop-filter: blur(24px) saturate(1.4);
}

:where([data-star-surface="liquid-glass"]) [data-star-toast] {
  border-radius: var(--star-radius-md);
}

:where([data-star-surface="liquid-glass"]) [data-star-popover-arrow] {
  background-color: var(--star-glass-tint);
  border-color: var(--star-glass-edge);
}

:where([data-star-surface="liquid-glass"]) [data-star-dialog-header],
:where([data-star-surface="liquid-glass"]) [data-star-dialog-footer] {
  border-color: var(--star-border);
}

:where([data-star-surface="liquid-glass"]) [data-star-context-menu] [role="menuitem"] {
  min-height: 44px;
  border-radius: var(--star-radius-sm);
}

:where([data-star-surface="liquid-glass"]) [data-star-context-menu] [role="menuitem"]:hover,
:where([data-star-surface="liquid-glass"]) [data-star-context-menu] [role="menuitem"]:focus {
  background-color: color-mix(in srgb, var(--star-primary) 12%, transparent);
}

/* 折叠面板：玻璃外壳包住稳定文字，触发器至少 44px */
:where([data-star-surface="liquid-glass"]) [data-star-accordion][data-variant="bordered"] {
  overflow: hidden;
  border: 1px solid var(--star-glass-edge);
  border-radius: var(--star-radius-lg);
  background-color: color-mix(in srgb, var(--star-glass-tint) 56%, transparent);
  box-shadow: var(--star-shadow-card);
  -webkit-backdrop-filter: blur(18px) saturate(1.25);
  backdrop-filter: blur(18px) saturate(1.25);
}

:where([data-star-surface="liquid-glass"]) [data-star-accordion-item],
:where([data-star-surface="liquid-glass"]) [data-star-accordion] > [data-state] {
  border-bottom: 1px solid var(--star-border);
}

:where([data-star-surface="liquid-glass"]) [data-star-accordion-trigger],
:where([data-star-surface="liquid-glass"]) [data-star-accordion] > [data-state] > button {
  min-height: 44px;
  color: var(--star-fg);
}

:where([data-star-surface="liquid-glass"]) [data-star-accordion-trigger]:hover,
:where([data-star-surface="liquid-glass"]) [data-star-accordion] > [data-state] > button:hover {
  color: var(--star-primary);
}

:where([data-star-surface="liquid-glass"]) [data-star-accordion-content] {
  color: var(--star-fg-2);
  font-size: 0.875rem;
  line-height: 1.55;
}

/* 标签页：胶囊轨道 + 白色指示片，选中片可横向滑动 */
:where([data-star-surface="liquid-glass"]) [data-star-tabs-list] {
  border: 1px solid var(--star-glass-edge);
  border-radius: var(--star-radius-full);
  background-color: color-mix(in srgb, var(--star-glass-tint) 54%, transparent);
  box-shadow: inset 0 1px 0 var(--star-glass-glint);
  -webkit-backdrop-filter: blur(16px) saturate(1.25);
  backdrop-filter: blur(16px) saturate(1.25);
}

:where([data-star-surface="liquid-glass"]) [data-star-tabs-list] [role="tab"] {
  min-height: 36px;
  border-radius: var(--star-radius-full);
  color: var(--star-fg-2);
}

:where([data-star-surface="liquid-glass"]) [data-star-tabs-list] [role="tab"][aria-selected="true"] {
  color: var(--star-fg);
}

:where([data-star-surface="liquid-glass"]) [data-star-tabs-indicator] {
  border-radius: var(--star-radius-full);
  background-color: color-mix(in srgb, var(--star-surface) 78%, transparent);
  box-shadow:
    inset 0 1px 0 var(--star-glass-glint),
    0 4px 12px -8px var(--star-glass-shadow);
}

:where([data-star-surface="liquid-glass"]) [data-star-tabs][data-variant="line"] [data-star-tabs-list] {
  border-width: 0 0 1px;
  border-radius: 0;
  background-color: transparent;
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}

:where([data-star-surface="liquid-glass"])
  [data-star-tabs][data-variant="line"]
  [data-star-tabs-list]
  [role="tab"] {
  border-radius: 0;
}

/* 滚动条：细、半透明、悬停加深 */
:where([data-star-surface="liquid-glass"]) [data-star-scroll] {
  scrollbar-color: var(--star-scrollbar-thumb) var(--star-scrollbar-track);
}

:where([data-star-surface="liquid-glass"]) [data-star-scroll]::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

:where([data-star-surface="liquid-glass"]) [data-star-scroll]::-webkit-scrollbar-track {
  background: var(--star-scrollbar-track);
}

:where([data-star-surface="liquid-glass"]) [data-star-scroll]::-webkit-scrollbar-thumb {
  border: 2px solid transparent;
  border-radius: 999px;
  background-color: var(--star-scrollbar-thumb);
  background-clip: padding-box;
}

:where([data-star-surface="liquid-glass"]) [data-star-scroll]::-webkit-scrollbar-thumb:hover {
  background-color: var(--star-scrollbar-thumb-hover);
  background-clip: padding-box;
}

/* 装饰：只留玻璃语言里的高光、气泡、网格；纸胶带一类隐喻隐藏 */
:where([data-star-surface="liquid-glass"]) [data-star-ornament] {
  color: var(--star-glass-glint);
  opacity: 0.58;
  filter: drop-shadow(0 1px 2px var(--star-glass-shadow));
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament-svg] {
  color: inherit;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="sparkle"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="glint"] {
  color: color-mix(in srgb, var(--star-glass-glint) 82%, var(--star-primary));
  opacity: 0.78;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="circle"] {
  color: var(--star-glass-focus);
  opacity: 0.46;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="pin"] {
  color: var(--star-primary);
  opacity: 0.72;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="burst"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="scribble"] {
  color: var(--star-primary);
  opacity: 0.3;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="blob"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="grid"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="dots"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="halftone"] {
  color: color-mix(in srgb, var(--star-glass-scene) 32%, var(--star-glass-mist));
  opacity: 0.34;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="speed"] {
  color: var(--star-glass-glint);
  opacity: 0.4;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="tape"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="staple"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="stamp"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="torn"] {
  display: none;
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  :where([data-star-surface="liquid-glass"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]),
  :where([data-star-surface="liquid-glass"]) [data-star-input],
  :where([data-star-surface="liquid-glass"]) [data-star-select] [role="combobox"],
  :where([data-star-surface="liquid-glass"]) [data-star-tag],
  :where([data-star-surface="liquid-glass"]) [data-star-badge] {
    background-color: var(--star-glass-tint);
  }

  :where([data-star-surface="liquid-glass"]) [data-star-popover-body],
  :where([data-star-surface="liquid-glass"]) [data-star-dialog-panel],
  :where([data-star-surface="liquid-glass"]) [data-star-picker-panel],
  :where([data-star-surface="liquid-glass"]) [data-star-toast],
  :where([data-star-surface="liquid-glass"]) [data-star-context-menu],
  :where([data-star-surface="liquid-glass"]) [data-star-accordion][data-variant="bordered"] {
    background-color: color-mix(in srgb, var(--star-glass-tint) 92%, var(--star-surface));
  }
}

@media (max-width: 360px) {
  :where([data-star-surface="liquid-glass"]) {
    background-attachment: scroll;
  }

  :where([data-star-surface="liquid-glass"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
    padding-inline: 0.875rem;
  }

  :where([data-star-surface="liquid-glass"]) [data-star-popover-body],
  :where([data-star-surface="liquid-glass"]) [data-star-dialog-panel],
  :where([data-star-surface="liquid-glass"]) [data-star-picker-panel],
  :where([data-star-surface="liquid-glass"]) [data-star-toast],
  :where([data-star-surface="liquid-glass"]) [data-star-context-menu] {
    max-width: calc(100vw - 1rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="liquid-glass"]) *,
  :where([data-star-surface="liquid-glass"]) *::before,
  :where([data-star-surface="liquid-glass"]) *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }

  :where([data-star-surface="liquid-glass"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
    scale: 1;
  }
}
`,
});

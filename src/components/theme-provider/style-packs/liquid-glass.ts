import { defineStylePack } from "../style-pack";
import { LIQUID_GLASS_MATERIAL_ICONS } from "./icons/liquid-glass";
import { liquidSurfaceTransitionCss } from "../surface-transition-css";

const liquidGlassDesign = {
  colors: {
    bg: "#E8F0F2",
    surface: "#F7FBFC",
    "surface-2": "#DEEAEE",
    "surface-3": "#CEDDE3",
    border: "rgb(9 38 44 / 0.12)",
    "border-strong": "rgb(9 38 44 / 0.24)",
    fg: "#0C2328",
    "fg-2": "#315158",
    "fg-3": "#5B767D",
    primary: "#0F6F80",
    "primary-hover": "#0B5A69",
    "primary-fg": "#F2FCFE",
    "primary-soft": "#D5EAEE",
    ring: "rgb(15 111 128 / 0.42)",
    danger: "#B4433A",
    "danger-hover": "#9C352D",
    "danger-fg": "#FFF7F5",
    "danger-ring": "rgb(180 67 58 / 0.38)",
    "danger-soft": "#F7E4E0",
    success: "#2F7058",
    "success-soft": "#DFF0E7",
    warning: "#96661C",
    "warning-soft": "#F6ECD6",
    info: "#2E6E88",
    "info-soft": "#DDEDF3",
    "info-ring": "rgb(46 110 136 / 0.34)",
    "success-hover": "#2f7058",
    "success-fg": "#ffffff",
    "success-ring": "#557b79",
    "warning-hover": "#96661c",
    "warning-fg": "#ffffff",
    "warning-ring": "#557b79",
    "info-hover": "#2e6e88",
    "info-fg": "#ffffff",
    overlay: "rgb(4 22 27 / 0.52)",
    selection: "color-mix(in srgb, #0F6F80 26%, transparent)",
    "scrollbar-thumb": "rgb(9 38 44 / 0.24)",
    "scrollbar-thumb-hover": "rgb(9 38 44 / 0.42)",
    "scrollbar-track": "transparent",
  },
  radius: { xs: 10, sm: 16, md: 22, lg: 28, full: 999 },
  fonts: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", ui-sans-serif, system-ui, sans-serif',
    mono: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
  },
  shadows: {
    raise:
      "inset 0 1px 0 rgb(255 255 255 / 0.7), 0 1px 2px rgb(6 32 38 / 0.08)",
    card: "inset 0 1px 0 rgb(255 255 255 / 0.62), inset 0 -1px 0 rgb(6 32 38 / 0.06), 0 26px 54px -30px rgb(6 32 38 / 0.36), 0 3px 10px -6px rgb(6 32 38 / 0.2)",
    pop: "inset 0 1px 0 rgb(255 255 255 / 0.72), 0 16px 36px -18px rgb(6 32 38 / 0.34)",
    float:
      "inset 0 1px 0 rgb(255 255 255 / 0.78), 0 28px 64px -24px rgb(6 32 38 / 0.42), 0 4px 14px -8px rgb(6 32 38 / 0.24)",
  },
  motion: {
    "duration-instant": 110,
    "duration-fast": 130,
    duration: 220,
    "duration-slow": 680,
    "ease-out": "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  vars: {
    "glass-scene-1": "#2C7C8E",
    "glass-scene-2": "#7CB9C4",
    "glass-scene-3": "#C4879D",
    "glass-scene-4": "#E6C78C",
    "glass-tint": "rgb(246 251 252 / 0.56)",
    "glass-tint-strong": "rgb(249 253 254 / 0.82)",
    "glass-card": "rgb(250 253 254 / 0.68)",
    "glass-edge": "rgb(255 255 255 / 0.8)",
    "glass-edge-soft": "rgb(255 255 255 / 0.4)",
    "glass-glint": "rgb(255 255 255 / 0.92)",
    "glass-shadow": "rgb(6 32 38 / 0.3)",
    "glass-blur": "26px",
    "glass-saturate": "1.55",
    "glass-radius-menu": "30px",
    "glass-display-tracking": "-0.042em",
    "glass-spring": "cubic-bezier(0.22, 1.35, 0.36, 1)",
    "content-width": "70rem",
    "section-gap": "5.5rem",
    "card-padding": "1.5rem",
    "element-gap": "1rem",
    density: "comfortable",
  },
} as const;

const liquidGlassDarkDesign = {
  colors: {
    bg: "#06181D",
    surface: "#0B252C",
    "surface-2": "#103039",
    "surface-3": "#163C46",
    border: "rgb(255 255 255 / 0.14)",
    "border-strong": "rgb(255 255 255 / 0.28)",
    fg: "#EFF9FA",
    "fg-2": "#BDD5D8",
    "fg-3": "#8EAAB0",
    primary: "#8FE0E8",
    "primary-hover": "#B2EBF0",
    "primary-fg": "#042126",
    "primary-soft": "#123B44",
    ring: "rgb(143 224 232 / 0.46)",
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
    "success-hover": "#8fd3ae",
    "success-fg": "#16181d",
    "success-ring": "#557b79",
    "warning-hover": "#e7c07a",
    "warning-fg": "#16181d",
    "warning-ring": "#557b79",
    "info-hover": "#8cc8dd",
    "info-fg": "#16181d",
    overlay: "rgb(2 9 12 / 0.72)",
    selection: "color-mix(in srgb, #8FE0E8 30%, transparent)",
    "scrollbar-thumb": "rgb(255 255 255 / 0.22)",
    "scrollbar-thumb-hover": "rgb(255 255 255 / 0.4)",
    "scrollbar-track": "transparent",
  },
  radius: { xs: 10, sm: 16, md: 22, lg: 28, full: 999 },
  fonts: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", ui-sans-serif, system-ui, sans-serif',
    mono: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
  },
  shadows: {
    raise:
      "inset 0 1px 0 rgb(255 255 255 / 0.16), 0 1px 2px rgb(0 0 0 / 0.4)",
    card: "inset 0 1px 0 rgb(255 255 255 / 0.16), inset 0 -1px 0 rgb(0 0 0 / 0.2), 0 26px 56px -30px rgb(0 0 0 / 0.85), 0 4px 12px -8px rgb(0 0 0 / 0.5)",
    pop: "inset 0 1px 0 rgb(255 255 255 / 0.2), 0 18px 40px -18px rgb(0 0 0 / 0.72)",
    float:
      "inset 0 1px 0 rgb(255 255 255 / 0.24), 0 30px 68px -24px rgb(0 0 0 / 0.88), 0 6px 18px -10px rgb(0 0 0 / 0.56)",
  },
  motion: {
    "duration-instant": 110,
    "duration-fast": 130,
    duration: 220,
    "duration-slow": 680,
    "ease-out": "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  vars: {
    "glass-scene-1": "#1E6C7B",
    "glass-scene-2": "#2E8B9B",
    "glass-scene-3": "#7A4E66",
    "glass-scene-4": "#B68C55",
    "glass-tint": "rgb(10 32 38 / 0.5)",
    "glass-tint-strong": "rgb(12 38 45 / 0.82)",
    "glass-card": "rgb(13 40 47 / 0.62)",
    "glass-edge": "rgb(255 255 255 / 0.32)",
    "glass-edge-soft": "rgb(255 255 255 / 0.16)",
    "glass-glint": "rgb(255 255 255 / 0.5)",
    "glass-shadow": "rgb(0 0 0 / 0.55)",
    "glass-blur": "30px",
    "glass-saturate": "1.65",
    "glass-radius-menu": "30px",
    "glass-display-tracking": "-0.042em",
    "glass-spring": "cubic-bezier(0.22, 1.35, 0.36, 1)",
    "content-width": "70rem",
    "section-gap": "5.5rem",
    "card-padding": "1.5rem",
    "element-gap": "1rem",
    density: "comfortable",
  },
} as const;

/** 液态玻璃：水色光场、半透明折射面板、方向高光与液面扫过切换。 */
export const liquidGlassStylePack = defineStylePack({
  id: "liquid-glass",
  iconStyle: "liquid-glass",
  icons: LIQUID_GLASS_MATERIAL_ICONS,
  label: "液态玻璃",
  description: "水色光场、模糊折射面板、方向高光与液面扫过切换",
  builtin: true,
  tone: "both",
  transition: {
    effect: "liquid",
    duration: 680,
    easing: "cubic-bezier(0.35, 0, 0.2, 1)",
    css: liquidSurfaceTransitionCss,
  },
  design: liquidGlassDesign,
  darkDesign: liquidGlassDarkDesign,
  css: `
:where([data-star-surface="liquid-glass"]) {
  color-scheme: light;
  background-color: var(--star-bg);
  background-image:
    radial-gradient(
      70rem 48rem at 4% -8%,
      color-mix(in srgb, var(--star-glass-scene-1) 72%, transparent),
      transparent 62%
    ),
    radial-gradient(
      52rem 40rem at 98% 4%,
      color-mix(in srgb, var(--star-glass-scene-3) 52%, transparent),
      transparent 64%
    ),
    radial-gradient(
      64rem 46rem at 72% 104%,
      color-mix(in srgb, var(--star-glass-scene-2) 60%, transparent),
      transparent 66%
    ),
    radial-gradient(
      36rem 28rem at 30% 52%,
      color-mix(in srgb, var(--star-glass-scene-4) 34%, transparent),
      transparent 70%
    ),
    linear-gradient(
      165deg,
      var(--star-bg) 0%,
      var(--star-surface-2) 58%,
      var(--star-surface-3) 100%
    );
  background-attachment: fixed;
  background-size: 100% 100%;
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

/* 玻璃基底：可透景的着色，用顶部受光和底部压边表现厚度。 */
:where([data-star-surface="liquid-glass"]) [data-star-card],
[data-star-card][data-star-surface="liquid-glass"],
:where([data-star-surface="liquid-glass"]) [data-star-table-scroll],
:where([data-star-surface="liquid-glass"]) [data-star-accordion][data-variant="bordered"] {
  position: relative;
  isolation: isolate;
  min-width: 0;
  overflow: clip;
  border: 1px solid var(--star-glass-edge);
  border-radius: var(--star-radius-lg);
  background-color: var(--star-glass-card);
  background-image:
    linear-gradient(
      152deg,
      color-mix(in srgb, var(--star-glass-glint) 34%, transparent),
      transparent 34% 62%,
      color-mix(in srgb, var(--star-glass-scene-2) 12%, transparent)
    ),
    linear-gradient(
      180deg,
      transparent 0 72%,
      color-mix(in srgb, var(--star-glass-scene-1) 8%, transparent)
    );
  box-shadow: var(--star-shadow-card);
  -webkit-backdrop-filter: blur(var(--star-glass-blur))
    saturate(var(--star-glass-saturate));
  backdrop-filter: blur(var(--star-glass-blur))
    saturate(var(--star-glass-saturate));
}

/* 镜面高光只铺表面，不压内容；光源统一来自左上。 */
:where([data-star-surface="liquid-glass"]) [data-star-card]::before,
[data-star-card][data-star-surface="liquid-glass"]::before,
:where([data-star-surface="liquid-glass"]) [data-star-table-scroll]::before,
:where([data-star-surface="liquid-glass"])
  [data-star-accordion][data-variant="bordered"]::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  background:
    linear-gradient(
      118deg,
      color-mix(in srgb, var(--star-glass-glint) 52%, transparent) 0%,
      transparent 24% 58%,
      color-mix(in srgb, var(--star-glass-glint) 16%, transparent) 76%,
      transparent 92%
    ),
    radial-gradient(
      44rem 18rem at 12% -8%,
      color-mix(in srgb, var(--star-glass-glint) 28%, transparent),
      transparent 68%
    );
  opacity: 0.72;
}

:where([data-star-surface="liquid-glass"]) [data-star-card] {
  --star-card-pad: clamp(1rem, 0.75rem + 1vw, 1.5rem);
  transform: none !important;
  transition:
    border-color var(--star-duration) var(--star-ease-out),
    box-shadow var(--star-duration) var(--star-ease-out),
    background-color var(--star-duration) var(--star-ease-out);
}

:where([data-star-surface="liquid-glass"]) [data-star-card]:hover,
[data-star-card][data-star-surface="liquid-glass"]:hover {
  border-color: color-mix(in srgb, var(--star-glass-glint) 72%, var(--star-glass-edge));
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

:where([data-star-surface="liquid-glass"]) [data-star-page-header-title] {
  font-weight: 500;
  letter-spacing: var(--star-glass-display-tracking);
}

/* 控件玻璃：更薄、更透，靠 1px 受光与内部折射层撑出厚度。
   宿主用 absolute / fixed / sticky 自行定位的按钮不再强制 relative，否则会盖掉定位类。 */
:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):not(.absolute):not(.fixed):not(.sticky) {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 44px;
  transform: none;
  border: 1px solid var(--star-glass-edge);
  border-radius: var(--star-radius-full);
  background-color: color-mix(in srgb, var(--star-glass-tint) 72%, transparent);
  background-image: linear-gradient(
    160deg,
    color-mix(in srgb, var(--star-glass-glint) 54%, transparent),
    transparent 42% 72%,
    color-mix(in srgb, var(--star-glass-scene-2) 16%, transparent)
  );
  color: var(--star-fg);
  box-shadow:
    inset 0 1px 0 var(--star-glass-glint),
    inset 1px 0 0 color-mix(in srgb, var(--star-glass-glint) 34%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--star-glass-scene-1) 24%, transparent),
    0 10px 26px -14px var(--star-glass-shadow);
  -webkit-backdrop-filter: blur(20px) saturate(var(--star-glass-saturate));
  backdrop-filter: blur(20px) saturate(var(--star-glass-saturate));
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
      132deg,
      color-mix(in srgb, var(--star-glass-glint) 58%, transparent),
      transparent 34%
    ),
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--star-glass-scene-2) 20%, transparent),
      transparent 70%
    );
  filter: url(#star-liquid-refraction);
  opacity: 0.86;
}

/* 悬停时一道高光沿玻璃表面扫过，模拟液面移动的反光。 */
:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  background: linear-gradient(
    110deg,
    transparent 18%,
    color-mix(in srgb, var(--star-glass-glint) 66%, transparent) 42%,
    transparent 58%
  );
  opacity: 0;
  transform: translateX(-130%);
  transition:
    transform 720ms var(--star-ease-out),
    opacity 180ms linear;
}

:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  border-color: color-mix(in srgb, var(--star-glass-glint) 82%, var(--star-glass-edge));
  background-color: color-mix(in srgb, var(--star-glass-tint) 86%, transparent);
  box-shadow:
    inset 0 1px 0 var(--star-glass-glint),
    inset 1px 0 0 color-mix(in srgb, var(--star-glass-glint) 48%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--star-glass-scene-1) 28%, transparent),
    0 14px 32px -16px var(--star-glass-shadow);
}

:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover::after {
  opacity: 0.85;
  transform: translateX(130%);
}

/* 配色槽位：玻璃表面保持折射与高光，只把底色换成槽位色的半透明染色 */
:where([data-star-surface="liquid-glass"])
  [data-star-button][data-type="primary"][data-color] {
  background-color: color-mix(in srgb, var(--star-btn-bg) 34%, transparent);
  color: var(--star-btn-fg, var(--star-fg));
}

:where([data-star-surface="liquid-glass"])
  [data-star-button][data-type="primary"][data-color]:hover {
  background-color: color-mix(in srgb, var(--star-btn-hover) 38%, transparent);
}

:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  scale: 0.965;
  transition-duration: 110ms, 110ms, 110ms, 110ms, 110ms;
}

:where([data-star-surface="liquid-glass"]) [data-star-button][data-type="primary"] {
  border-color: color-mix(in srgb, var(--star-glass-glint) 44%, transparent);
  background-color: color-mix(in srgb, var(--star-primary) 88%, transparent);
  background-image: linear-gradient(
    155deg,
    color-mix(in srgb, var(--star-glass-glint) 42%, transparent),
    transparent 46%
  );
  color: var(--star-primary-fg);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--star-glass-glint) 82%, transparent),
    inset 0 -1px 0 color-mix(in srgb, var(--star-primary) 52%, transparent),
    0 12px 30px -14px var(--star-glass-shadow);
}

:where([data-star-surface="liquid-glass"]) [data-star-button][data-type="primary"]:hover {
  background-color: color-mix(in srgb, var(--star-primary-hover) 92%, transparent);
}

/* 危险按钮加 not 链压过通用玻璃底规则，否则会退回和主色一样的玻璃色 */
:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"],
:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"] {
  border-color: color-mix(in srgb, var(--star-danger) 36%, transparent);
  background-color: color-mix(in srgb, var(--star-danger) 90%, transparent);
  color: var(--star-danger-fg);
}

:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"]:hover,
:where([data-star-surface="liquid-glass"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"]:hover {
  background-color: var(--star-danger-hover);
}

:where([data-star-surface="liquid-glass"]) [data-star-button][data-type="text"],
:where([data-star-surface="liquid-glass"]) [data-star-button][data-type="link"] {
  transform: none !important;
  transition:
    background-color var(--star-duration) var(--star-ease-out),
    color var(--star-duration) var(--star-ease-out);
}

/* 输入框沿用同一玻璃配方，焦点环独立于背景保证对比度。 */
:where([data-star-surface="liquid-glass"]) [data-star-input],
:where([data-star-surface="liquid-glass"]) [data-star-select] [role="combobox"] {
  min-height: 44px;
  border: 1px solid var(--star-glass-edge-soft);
  border-radius: var(--star-radius-full);
  background-color: color-mix(in srgb, var(--star-glass-tint) 64%, transparent);
  background-image: linear-gradient(
    160deg,
    color-mix(in srgb, var(--star-glass-glint) 34%, transparent),
    transparent 52%
  );
  color: var(--star-fg);
  box-shadow:
    inset 0 1px 0 var(--star-glass-glint),
    inset 0 -1px 0 color-mix(in srgb, var(--star-glass-scene-1) 16%, transparent),
    0 10px 24px -18px var(--star-glass-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
  backdrop-filter: blur(18px) saturate(1.4);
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
  border-color: var(--star-glass-focus, var(--star-primary));
  box-shadow:
    0 0 0 2px var(--star-bg),
    0 0 0 4px var(--star-ring),
    inset 0 1px 0 var(--star-glass-glint),
    0 12px 28px -20px var(--star-glass-shadow);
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

/* 标签与徽标保留语义色，只把底片换成薄玻璃。 */
:where([data-star-surface="liquid-glass"]) [data-star-tag],
:where([data-star-surface="liquid-glass"])
  [data-star-badge]:not([data-star-badge-counter]):not([data-dot="true"]) {
  translate: none !important;
  border-width: 1px;
  border-color: color-mix(in srgb, currentColor 26%, transparent);
  background-color: color-mix(in srgb, currentColor 10%, var(--star-glass-tint));
  box-shadow: inset 0 1px 0 var(--star-glass-glint);
  -webkit-backdrop-filter: blur(12px) saturate(1.35);
  backdrop-filter: blur(12px) saturate(1.35);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.025em;
}

/* 数值和圆点保留语义实底，只加玻璃反光，避免浅色底吞掉前景文字。 */
:where([data-star-surface="liquid-glass"]) [data-star-badge][data-star-badge-counter],
:where([data-star-surface="liquid-glass"]) [data-star-badge][data-dot="true"] {
  translate: none !important;
  border-color: color-mix(in srgb, var(--star-glass-glint) 38%, transparent);
  background-image: linear-gradient(
    145deg,
    color-mix(in srgb, var(--star-glass-glint) 34%, transparent),
    transparent 46%
  );
  box-shadow:
    inset 0 1px 0 var(--star-glass-glint),
    0 3px 10px -5px var(--star-glass-shadow);
}

:where([data-star-surface="liquid-glass"]) [data-star-badge][data-dot="true"] {
  border-width: 0;
}

:where([data-star-surface="liquid-glass"]) [data-star-tag][data-shape="rect"] {
  border-radius: var(--star-radius-xs);
}

/* 表格头用更实的着色玻璃，正文保持足够对比。 */
:where([data-star-surface="liquid-glass"]) [data-star-table] {
  min-width: 0;
  color: var(--star-fg-2);
}

:where([data-star-surface="liquid-glass"]) [data-star-table] th {
  border-bottom: 1px solid var(--star-border);
  background-color: color-mix(in srgb, var(--star-glass-tint-strong) 70%, transparent);
  color: var(--star-fg-3);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.025em;
  text-transform: uppercase;
  -webkit-backdrop-filter: blur(16px) saturate(1.3);
  backdrop-filter: blur(16px) saturate(1.3);
}

:where([data-star-surface="liquid-glass"]) [data-star-table] td {
  border-bottom: 1px solid var(--star-border);
}

:where([data-star-surface="liquid-glass"]) [data-star-table] tbody tr {
  transition: background-color var(--star-duration) var(--star-ease-out);
}

:where([data-star-surface="liquid-glass"]) [data-star-table] tbody tr:hover {
  background-color: color-mix(in srgb, var(--star-primary) 7%, transparent);
}

:where([data-star-surface="liquid-glass"]) [data-star-table] tbody tr[data-state="selected"] {
  background-color: var(--star-primary-soft);
}

/* 浮层：更高浓度的着色玻璃，保证短内容在亮暗背景上都清晰。 */
:where([data-star-surface="liquid-glass"]) [data-star-popover] {
  border: 0;
  background: transparent;
  box-shadow: none;
}

:where([data-star-surface="liquid-glass"]) [data-star-popover-body],
:where([data-star-surface="liquid-glass"]) [data-star-picker-panel],
:where([data-star-surface="liquid-glass"]) [data-star-toast],
:where([data-star-surface="liquid-glass"]) [data-star-context-menu] {
  border: 1px solid var(--star-glass-edge);
  border-radius: var(--star-glass-radius-menu);
  background-color: var(--star-glass-tint-strong);
  background-image: linear-gradient(
    150deg,
    color-mix(in srgb, var(--star-glass-glint) 26%, transparent),
    transparent 48%
  );
  color: var(--star-fg);
  box-shadow: var(--star-shadow-float);
  -webkit-backdrop-filter: blur(30px) saturate(1.55);
  backdrop-filter: blur(30px) saturate(1.55);
}

:where([data-star-surface="liquid-glass"]) [data-star-dialog-panel] {
  border: 1px solid var(--star-glass-edge);
  border-radius: var(--star-radius-lg);
  background-color: color-mix(in srgb, var(--star-glass-tint-strong) 94%, transparent);
  background-image: linear-gradient(
    150deg,
    color-mix(in srgb, var(--star-glass-glint) 22%, transparent),
    transparent 44%
  );
  color: var(--star-fg);
  box-shadow: var(--star-shadow-float);
  -webkit-backdrop-filter: blur(34px) saturate(1.5);
  backdrop-filter: blur(34px) saturate(1.5);
}

:where([data-star-surface="liquid-glass"]) [data-star-toast] {
  border-radius: var(--star-radius-md);
}

:where([data-star-surface="liquid-glass"]) [data-star-popover-arrow] {
  background-color: var(--star-glass-tint-strong);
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
  background-color: color-mix(in srgb, var(--star-primary) 14%, transparent);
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

/* 标签页：胶囊玻璃轨道，选中片用更亮的受光玻璃。 */
:where([data-star-surface="liquid-glass"]) [data-star-tabs-list] {
  border: 1px solid var(--star-glass-edge-soft);
  border-radius: var(--star-radius-full);
  background-color: color-mix(in srgb, var(--star-glass-tint) 58%, transparent);
  box-shadow:
    inset 0 1px 0 var(--star-glass-glint),
    inset 0 -1px 0 color-mix(in srgb, var(--star-glass-scene-1) 14%, transparent);
  -webkit-backdrop-filter: blur(18px) saturate(1.35);
  backdrop-filter: blur(18px) saturate(1.35);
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
  background-color: color-mix(in srgb, var(--star-glass-tint-strong) 92%, transparent);
  box-shadow:
    inset 0 1px 0 var(--star-glass-glint),
    0 4px 14px -8px var(--star-glass-shadow);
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

/* 滚动条：细、半透明、悬停加深。 */
@supports not selector(::-webkit-scrollbar) {
  :where([data-star-surface="liquid-glass"]) [data-star-scroll] {
    scrollbar-width: thin;
    scrollbar-color: var(--star-scrollbar-thumb) var(--star-scrollbar-track);
  }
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

/* 装饰只保留水色玻璃语言：高光、气泡与折射色斑。 */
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
  opacity: 0.8;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="circle"] {
  color: var(--star-glass-scene-2);
  opacity: 0.5;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="pin"] {
  color: var(--star-primary);
  opacity: 0.72;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="burst"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="scribble"] {
  color: var(--star-glass-scene-3);
  opacity: 0.38;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="blob"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="grid"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="dots"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="halftone"] {
  color: color-mix(in srgb, var(--star-glass-scene-1) 30%, var(--star-glass-scene-2));
  opacity: 0.36;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="speed"] {
  color: var(--star-glass-glint);
  opacity: 0.42;
}

:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="tape"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="staple"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="stamp"],
:where([data-star-surface="liquid-glass"]) [data-star-ornament][data-kind="torn"] {
  display: none;
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  :where([data-star-surface="liquid-glass"]) [data-star-card],
  [data-star-card][data-star-surface="liquid-glass"],
  :where([data-star-surface="liquid-glass"]) [data-star-table-scroll],
  :where([data-star-surface="liquid-glass"]) [data-star-accordion][data-variant="bordered"] {
    background-color: color-mix(in srgb, var(--star-surface) 88%, var(--star-glass-tint));
  }

  :where([data-star-surface="liquid-glass"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]),
  :where([data-star-surface="liquid-glass"]) [data-star-input],
  :where([data-star-surface="liquid-glass"]) [data-star-select] [role="combobox"],
  :where([data-star-surface="liquid-glass"]) [data-star-tag] {
    background-color: var(--star-glass-tint-strong);
  }

  :where([data-star-surface="liquid-glass"]) [data-star-popover-body],
  :where([data-star-surface="liquid-glass"]) [data-star-dialog-panel],
  :where([data-star-surface="liquid-glass"]) [data-star-picker-panel],
  :where([data-star-surface="liquid-glass"]) [data-star-toast],
  :where([data-star-surface="liquid-glass"]) [data-star-context-menu] {
    background-color: color-mix(in srgb, var(--star-glass-tint-strong) 96%, var(--star-surface));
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

/* 带角标的图标按钮：解除玻璃/材质层裁切，角标锚在按钮右上角外沿 */
:where([data-star-surface="liquid-glass"]) [data-star-button][data-has-badge] {
  overflow: visible !important;
}
`,
});

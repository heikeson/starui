import { defineStylePack } from "../style-pack";
import { TECH_MATERIAL_ICONS } from "./icons/tech";

const techDesign = {
  colors: {
    bg: "#050b12",
    surface: "#0a141e",
    "surface-2": "#0f1d2a",
    "surface-3": "#142736",
    border: "#1b3648",
    "border-strong": "#2b5b76",
    fg: "#d9f4ff",
    "fg-2": "#93b9cc",
    "fg-3": "#63879b",
    primary: "#2de2e6",
    "primary-hover": "#6ff7fa",
    "primary-fg": "#031014",
    "primary-soft": "#0b3b42",
    ring: "color-mix(in srgb, #2de2e6 42%, transparent)",
    danger: "#ff4d6d",
    "danger-hover": "#ff728c",
    "danger-fg": "#17040a",
    "danger-ring": "color-mix(in srgb, #ff4d6d 38%, transparent)",
    "danger-soft": "#3a1020",
    success: "#7cffb2",
    "success-soft": "#0d3324",
    warning: "#ffcc66",
    "warning-soft": "#33270c",
    info: "#4da3ff",
    "info-soft": "#0d2440",
    "info-ring": "color-mix(in srgb, #4da3ff 38%, transparent)",
    "success-hover": "#b8ffd5",
    "success-fg": "#16181d",
    "success-ring": "color-mix(in srgb, #7cffb2 38%, transparent)",
    "warning-hover": "#ffd98e",
    "warning-fg": "#16181d",
    "warning-ring": "color-mix(in srgb, #ffcc66 38%, transparent)",
    "info-hover": "#6bb3ff",
    "info-fg": "#16181d",
    overlay: "rgb(1 6 11 / 0.76)",
    selection: "color-mix(in srgb, #2de2e6 32%, transparent)",
    "scrollbar-thumb": "#24506a",
    "scrollbar-thumb-hover": "#2f6d8f",
    "scrollbar-track": "#0a141e",
  },
  radius: { xs: 1, sm: 3, md: 5, lg: 8, full: 999 },
  fonts: {
    sans: '"Rajdhani", "Bahnschrift", "DIN Alternate", ui-sans-serif, system-ui, sans-serif',
    mono: '"JetBrains Mono", "Cascadia Code", ui-monospace, "SFMono-Regular", monospace',
  },
  shadows: {
    raise: "inset 0 0 0 1px color-mix(in srgb, #2de2e6 12%, transparent), 0 0 12px -6px color-mix(in srgb, #2de2e6 60%, transparent)",
    card: "inset 0 0 0 1px color-mix(in srgb, #2de2e6 16%, transparent), 0 0 28px -18px color-mix(in srgb, #2de2e6 80%, transparent)",
    pop: "inset 0 0 0 1px color-mix(in srgb, #2de2e6 24%, transparent), 0 0 40px -16px color-mix(in srgb, #2de2e6 86%, transparent)",
    float: "0 0 52px -18px color-mix(in srgb, #2de2e6 76%, transparent)",
  },
  vars: {
    "tech-cyan": "#2de2e6",
    "tech-lime": "#7cffb2",
    "tech-magenta": "#ff4d6d",
    "tech-amber": "#ffcc66",
    "tech-blue": "#4da3ff",
  },
} as const;

/** 科技 HUD：深空底、双层网格、切角按钮、角标与扫描线。 */
export const techStylePack = defineStylePack({
  id: "tech",
  iconStyle: "tech",
  icons: TECH_MATERIAL_ICONS,
  label: "科技",
  description: "深空 HUD、双层网格、切角与扫描线",
  builtin: true,
  tone: "dark",
  transition: {
    effect: "tech",
    duration: 640,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    css: `
html[data-star-surface-transition="replace"][data-star-surface-effect="tech"]::view-transition-image-pair(root) {
  background-color: var(--star-bg, Canvas);
  background-image:
    radial-gradient(
      circle at 50% 50%,
      color-mix(in srgb, var(--star-primary, currentColor) 20%, transparent),
      transparent 42%
    ),
    repeating-linear-gradient(
      90deg,
      color-mix(in srgb, var(--star-primary, currentColor) 11%, transparent) 0 1px,
      transparent 1px 48px
    ),
    repeating-linear-gradient(
      0deg,
      color-mix(in srgb, var(--star-primary, currentColor) 8%, transparent) 0 1px,
      transparent 1px 32px
    ),
    linear-gradient(
      180deg,
      transparent 0 36%,
      color-mix(in srgb, var(--star-primary, currentColor) 26%, transparent) 48%,
      transparent 60%
    );
  background-size: 100% 100%, 48px 48px, 32px 32px, 100% 180%;
  background-position: 0 0, 0 0, 0 0, 0 100%;
  box-shadow:
    inset 0 0 0 1px
      color-mix(in srgb, var(--star-primary, currentColor) 42%, transparent),
    inset 0 0 72px
      color-mix(in srgb, var(--star-primary, currentColor) 18%, transparent);
}

html[data-star-surface-transition="replace"][data-star-surface-effect="tech"]::view-transition-old(root) {
  z-index: 1;
  will-change: opacity;
  animation: star-tech-surface-old
    var(--star-surface-transition-duration, 640ms)
    var(--star-surface-transition-easing, cubic-bezier(0.22, 1, 0.36, 1)) both;
}

html[data-star-surface-transition="replace"][data-star-surface-effect="tech"]::view-transition-new(root) {
  z-index: 2;
  will-change: mask-position, mask-size, opacity;
  animation: star-tech-surface-new
    var(--star-surface-transition-duration, 640ms)
    var(--star-surface-transition-easing, cubic-bezier(0.22, 1, 0.36, 1)) both;
}

@keyframes star-tech-surface-old {
  0% {
    opacity: 1;
  }
  8% {
    opacity: 0.78;
  }
  12% {
    opacity: 0.9;
  }
  18% {
    opacity: 0.62;
  }
  44% {
    opacity: 0.28;
  }
  100% {
    opacity: 0;
  }
}

@keyframes star-tech-surface-new {
  0% {
    opacity: 0;
    mask-image: repeating-linear-gradient(
      180deg,
      #000 0 2px,
      transparent 2px 22px
    );
    mask-size: 100% 160%;
    mask-position: 0 100%;
  }
  18% {
    opacity: 0.62;
    mask-size: 100% 145%;
    mask-position: 0 72%;
  }
  40% {
    opacity: 0.84;
    mask-size: 100% 125%;
    mask-position: 0 36%;
  }
  64% {
    opacity: 0.96;
    mask-size: 100% 110%;
    mask-position: 0 8%;
  }
  82% {
    opacity: 1;
    mask-image: linear-gradient(#000, #000);
    mask-size: 100% 100%;
    mask-position: 0 0;
  }
  100% {
    opacity: 1;
    mask-image: linear-gradient(#000, #000);
    mask-size: 100% 100%;
    mask-position: 0 0;
  }
}

`,
  },
  design: techDesign,
  css: `
:where([data-star-surface="tech"]) {
  color-scheme: dark;
  background-color: var(--star-bg);
  background-image:
    radial-gradient(
      circle at 18% -8%,
      color-mix(in srgb, var(--star-primary) 18%, transparent),
      transparent 42%
    ),
    radial-gradient(
      circle at 88% 110%,
      color-mix(in srgb, var(--star-info) 12%, transparent),
      transparent 46%
    ),
    linear-gradient(
      color-mix(in srgb, var(--star-primary) 5%, transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      color-mix(in srgb, var(--star-primary) 5%, transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      color-mix(in srgb, var(--star-primary) 12%, transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      color-mix(in srgb, var(--star-primary) 12%, transparent) 1px,
      transparent 1px
    );
  background-size: 100% 100%, 100% 100%, 32px 32px, 32px 32px, 160px 160px, 160px 160px;
}

:where([data-star-surface="tech"]) ::selection {
  background: var(--star-selection);
}

/* 卡片与表格：半透明舱板、细描边、网格底 */
:where([data-star-surface="tech"]) [data-star-card],
:where([data-star-surface="tech"]) [data-star-table] {
  border-width: 1px;
  border-color: color-mix(in srgb, var(--star-primary) 34%, var(--star-border));
  background-color: color-mix(in srgb, var(--star-surface) 92%, var(--star-primary));
  background-image:
    linear-gradient(
      color-mix(in srgb, var(--star-primary) 5%, transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      color-mix(in srgb, var(--star-primary) 5%, transparent) 1px,
      transparent 1px
    );
  background-size: 22px 22px;
}

:where([data-star-surface="tech"]) [data-star-popover],
:where([data-star-surface="tech"]) [data-star-dialog-panel],
:where([data-star-surface="tech"]) [data-star-picker-panel],
:where([data-star-surface="tech"]) [data-star-context-menu],
:where([data-star-surface="tech"]) [data-star-toast],
:where([data-star-surface="tech"]) [data-star-accordion][data-variant="bordered"] {
  border-width: 1px;
  border-color: color-mix(in srgb, var(--star-primary) 38%, var(--star-border));
  background-color: color-mix(in srgb, var(--star-surface) 96%, transparent);
  background-image:
    linear-gradient(
      color-mix(in srgb, var(--star-primary) 4%, transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      color-mix(in srgb, var(--star-primary) 4%, transparent) 1px,
      transparent 1px
    );
  background-size: 18px 18px;
  box-shadow: var(--star-shadow-pop);
  backdrop-filter: blur(10px);
}

:where([data-star-surface="tech"]) [data-star-card],
[data-star-card][data-star-surface="tech"] {
  isolation: isolate;
  box-shadow: var(--star-shadow-card);
}

:where([data-star-surface="tech"]) [data-star-card-title] {
  color: var(--star-fg);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* 扫描带 */
:where([data-star-surface="tech"]) [data-star-card]::before,
[data-star-card][data-star-surface="tech"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  height: 30%;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    transparent,
    color-mix(in srgb, var(--star-primary) 22%, transparent),
    transparent
  );
  opacity: 0.3;
  animation: star-tech-scan 7s linear infinite;
}

/* 四角括号 + 右上切角 */
:where([data-star-surface="tech"]) [data-star-card]::after,
[data-star-card][data-star-surface="tech"]::after {
  content: "";
  position: absolute;
  inset: 7px;
  z-index: 1;
  pointer-events: none;
  background:
    linear-gradient(var(--star-primary), var(--star-primary)) left top / 14px 1px no-repeat,
    linear-gradient(var(--star-primary), var(--star-primary)) left top / 1px 14px no-repeat,
    linear-gradient(var(--star-primary), var(--star-primary)) right top / 14px 1px no-repeat,
    linear-gradient(var(--star-primary), var(--star-primary)) right top / 1px 14px no-repeat,
    linear-gradient(var(--star-primary), var(--star-primary)) left bottom / 14px 1px no-repeat,
    linear-gradient(var(--star-primary), var(--star-primary)) left bottom / 1px 14px no-repeat,
    linear-gradient(var(--star-primary), var(--star-primary)) right bottom / 14px 1px no-repeat,
    linear-gradient(var(--star-primary), var(--star-primary)) right bottom / 1px 14px no-repeat;
  opacity: 0.5;
}

/* 悬浮：描边泛蓝光、四角括号点亮，沿用 HUD 语言 */
:where([data-star-surface="tech"]) [data-star-card],
[data-star-card][data-star-surface="tech"] {
  transition:
    border-color 180ms var(--star-ease-standard),
    box-shadow 180ms var(--star-ease-standard);
}

:where([data-star-surface="tech"]) [data-star-card]:hover,
[data-star-card][data-star-surface="tech"]:hover {
  border-color: color-mix(in srgb, var(--star-primary) 55%, var(--star-border));
  box-shadow:
    var(--star-shadow-card),
    0 0 24px -6px color-mix(in srgb, var(--star-primary) 45%, transparent);
}

:where([data-star-surface="tech"]) [data-star-card]:hover::after,
[data-star-card][data-star-surface="tech"]:hover::after {
  opacity: 1;
}

@keyframes star-tech-scan {
  from {
    top: -30%;
  }
  to {
    top: 100%;
  }
}

/* 按钮：切角、等宽大写、按下位移 */
:where([data-star-surface="tech"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):not(.absolute):not(.fixed):not(.sticky) {
  position: relative;
  border-color: color-mix(in srgb, var(--star-primary) 42%, var(--star-border-strong));
  border-radius: 0;
  clip-path: polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 9px 100%, 0 calc(100% - 9px));
  font-family: var(--star-font-mono);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background-image: linear-gradient(
    180deg,
    color-mix(in srgb, var(--star-primary) 10%, transparent),
    transparent 64%
  );
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--star-primary) 14%, transparent),
    0 0 18px -10px color-mix(in srgb, var(--star-primary) 80%, transparent);
  transition:
    background-color 140ms var(--star-ease-standard),
    box-shadow 140ms var(--star-ease-standard),
    translate 140ms var(--star-ease-standard);
}

:where([data-star-surface="tech"]) [data-star-button][data-type="primary"] {
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--star-primary) 66%, transparent),
    0 0 22px -8px color-mix(in srgb, var(--star-primary) 92%, transparent);
}

:where([data-star-surface="tech"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--star-primary) 50%, transparent),
    0 0 28px -8px color-mix(in srgb, var(--star-primary) 96%, transparent);
  translate: 0 -1px;
}

:where([data-star-surface="tech"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  translate: 1px 1px;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--star-primary) 70%, transparent);
}

/* 按钮右下角标 */
:where([data-star-surface="tech"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])::after {
  content: "";
  position: absolute;
  right: 5px;
  bottom: 5px;
  z-index: 1;
  width: 7px;
  height: 7px;
  border-right: 1px solid currentColor;
  border-bottom: 1px solid currentColor;
  opacity: 0.45;
  pointer-events: none;
}

:where([data-star-surface="tech"]) [data-star-input],
:where([data-star-surface="tech"]) [data-star-select] [role="combobox"] {
  border-color: color-mix(in srgb, var(--star-primary) 36%, var(--star-border-strong));
  background-color: color-mix(in srgb, var(--star-surface-2) 84%, transparent);
  background-image: linear-gradient(
    90deg,
    color-mix(in srgb, var(--star-primary) 7%, transparent),
    transparent 34%
  );
  box-shadow:
    inset 2px 0 0 -1px var(--star-primary),
    inset 0 1px 0 color-mix(in srgb, var(--star-primary) 8%, transparent);
}

:where([data-star-surface="tech"]) [data-star-input]:focus,
:where([data-star-surface="tech"]) [data-star-input]:focus-within,
:where([data-star-surface="tech"]) [data-star-select] [role="combobox"]:focus-visible {
  box-shadow:
    inset 2px 0 0 -1px var(--star-primary-hover),
    inset 0 0 0 1px color-mix(in srgb, var(--star-primary) 38%, transparent),
    0 0 18px -10px color-mix(in srgb, var(--star-primary) 90%, transparent);
}

:where([data-star-surface="tech"]) [data-star-tag],
:where([data-star-surface="tech"]) [data-star-badge] {
  border-color: color-mix(in srgb, currentColor 54%, transparent);
  border-radius: 0;
  font-family: var(--star-font-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow: inset 0 0 12px -8px currentColor;
}

:where([data-star-surface="tech"]) [data-star-table] {
  overflow: hidden;
  border-radius: var(--star-radius-md);
}

:where([data-star-surface="tech"]) [data-star-table] thead tr {
  background-color: color-mix(in srgb, var(--star-primary) 8%, transparent);
}

:where([data-star-surface="tech"]) [data-star-table] th {
  font-family: var(--star-font-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--star-primary) 74%, var(--star-fg));
}

:where([data-star-surface="tech"]) [data-star-table] tbody tr {
  transition: background-color 120ms var(--star-ease-standard);
}

:where([data-star-surface="tech"]) [data-star-table] tbody tr:hover {
  background-color: color-mix(in srgb, var(--star-primary) 5%, transparent);
}

:where([data-star-surface="tech"]) [data-star-tabs-indicator] {
  box-shadow: 0 0 14px -6px var(--star-primary);
}

:where([data-star-surface="tech"]) [data-star-accordion] [data-state] {
  border-left: 1px solid color-mix(in srgb, var(--star-primary) 30%, transparent);
}

[data-star-card][data-star-surface="tech"] {
  border-width: 1px;
  border-color: color-mix(in srgb, var(--star-primary) 34%, var(--star-border));
  border-radius: 8px;
  background-color: color-mix(in srgb, var(--star-surface) 92%, var(--star-primary));
  background-image:
    linear-gradient(
      color-mix(in srgb, var(--star-primary) 5%, transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      color-mix(in srgb, var(--star-primary) 5%, transparent) 1px,
      transparent 1px
    );
  background-size: 22px 22px;
  box-shadow: var(--star-shadow-card);
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="tech"]) [data-star-card]::before,
  [data-star-card][data-star-surface="tech"]::before {
    animation: none;
    opacity: 0;
  }

  :where([data-star-surface="tech"]) [data-star-button],
  :where([data-star-surface="tech"]) [data-star-table] tbody tr {
    transition: none;
  }
}

/* 带角标的图标按钮：解除玻璃/材质层裁切，角标锚在按钮右上角外沿 */
:where([data-star-surface="tech"]) [data-star-button][data-has-badge] {
  overflow: visible !important;
}
`,
});

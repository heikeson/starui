import { defineStylePack } from "../style-pack";
import { SKETCH_MATERIAL_ICONS } from "./icons/sketch";
import { revealSurfaceTransitionCss } from "../surface-transition-css";

const sketchColors = {
  bg: "#f3e7d3",
  surface: "#fffaf0",
  "surface-2": "#f6ecdc",
  "surface-3": "#ecdec7",
  border: "#d8c5a5",
  "border-strong": "#b49c79",
  fg: "#33291f",
  "fg-2": "#5c4c3c",
  "fg-3": "#8a7459",
  primary: "#cf3f27",
  "primary-hover": "#b2331d",
  "primary-fg": "#fffaf0",
  "primary-soft": "#f7d5c9",
  ring: "color-mix(in srgb, #d9472f 38%, transparent)",
  danger: "#bf372e",
  "danger-hover": "#a32b23",
  "danger-fg": "#fffaf0",
  "danger-ring": "color-mix(in srgb, #bf372e 34%, transparent)",
  "danger-soft": "#f4d2cc",
  success: "#3f7d5a",
  "success-soft": "#dbe9d5",
  warning: "#c58b1c",
  "warning-soft": "#f6e3ae",
  info: "#3b6f8a",
  "info-soft": "#d6e7ee",
  "info-ring": "color-mix(in srgb, #3b6f8a 34%, transparent)",
  "success-hover": "#366c4e",
  "success-fg": "#ffffff",
  "success-ring": "#ff6b6b",
  "warning-hover": "#b8821a",
  "warning-fg": "#2c2c2c",
  "warning-ring": "#ff6b6b",
  "info-hover": "#315d74",
  "info-fg": "#ffffff",
  overlay: "rgb(43 32 21 / 0.46)",
  selection: "color-mix(in srgb, #e0b23a 42%, transparent)",
  "scrollbar-thumb": "#c7ad86",
  "scrollbar-thumb-hover": "#ab8f66",
  "scrollbar-track": "#f6ecdc",
} as const;

const sketchShadows = {
  raise: "2px 2px 0 -1px color-mix(in srgb, #33291f 20%, transparent)",
  card: "4px 4px 0 -1px color-mix(in srgb, #33291f 22%, transparent)",
  pop: "6px 6px 0 -1px color-mix(in srgb, #33291f 24%, transparent)",
  float: "8px 9px 0 -2px color-mix(in srgb, #33291f 26%, transparent)",
} as const;

/** 手绘涂鸦：多层纸纹、马克笔、胶带与彩色铅笔批注。 */
export const sketchStylePack = defineStylePack({
  id: "sketch",
  iconStyle: "sketch",
  icons: SKETCH_MATERIAL_ICONS,
  label: "手绘涂鸦",
  description: "纸纤维、胶带、咖啡渍与多色马克笔",
  builtin: true,
  tone: "both",
  transition: {
    effect: "reveal",
    duration: 320,
    css: revealSurfaceTransitionCss,
  },
  design: {
    colors: sketchColors,
    radius: { xs: 5, sm: 9, md: 12, lg: 16, full: 999 },
    fonts: {
      sans: '"Segoe Print", "Bradley Hand", "Kaiti SC", "STKaiti", "KaiTi", "Comic Sans MS", cursive',
    },
    shadows: sketchShadows,
    vars: {
      "sketch-ink": "#33291f",
      "sketch-paper": "#fffaf0",
      "sketch-red": "#d9472f",
      "sketch-blue": "#3b6f8a",
      "sketch-yellow": "#e0b23a",
      "sketch-green": "#3f7d5a",
    },
  },
  darkDesign: {
    colors: {
      bg: "#221b15",
      surface: "#2b241d",
      "surface-2": "#332a21",
      "surface-3": "#3d3328",
      border: "#5b4a38",
      "border-strong": "#7c654d",
      fg: "#f3e5cf",
      "fg-2": "#d0bb9d",
      "fg-3": "#9d8669",
      primary: "#ff8064",
      "primary-hover": "#ffa188",
      "primary-fg": "#2b120d",
      "primary-soft": "#4a241b",
      ring: "color-mix(in srgb, #ff8064 40%, transparent)",
      danger: "#ff7568",
      "danger-hover": "#ff958a",
      "danger-fg": "#2b0d0a",
      "danger-ring": "color-mix(in srgb, #ff7568 36%, transparent)",
      "danger-soft": "#4a1e1a",
      success: "#8ac9a1",
      "success-soft": "#1f3a2b",
      warning: "#edc36b",
      "warning-soft": "#463614",
      info: "#86bdd6",
      "info-soft": "#1c3542",
      "info-ring": "color-mix(in srgb, #86bdd6 36%, transparent)",
      "success-hover": "#a5d6b7",
      "success-fg": "#2c2c2c",
      "success-ring": "#ff6b6b",
      "warning-hover": "#f2d393",
      "warning-fg": "#2c2c2c",
      "warning-ring": "#ff6b6b",
      "info-hover": "#a1ccdf",
      "info-fg": "#2c2c2c",
      overlay: "rgb(10 7 5 / 0.7)",
      selection: "color-mix(in srgb, #edc36b 32%, transparent)",
      "scrollbar-thumb": "#6b563f",
      "scrollbar-thumb-hover": "#836b51",
      "scrollbar-track": "#2b241d",
    },
    radius: { xs: 5, sm: 9, md: 12, lg: 16, full: 999 },
    fonts: {
      sans: '"Segoe Print", "Bradley Hand", "Kaiti SC", "STKaiti", "KaiTi", "Comic Sans MS", cursive',
    },
    shadows: {
      raise: "2px 2px 0 -1px color-mix(in srgb, #080604 48%, transparent)",
      card: "4px 4px 0 -1px color-mix(in srgb, #080604 52%, transparent)",
      pop: "6px 6px 0 -1px color-mix(in srgb, #080604 58%, transparent)",
      float: "8px 9px 0 -2px color-mix(in srgb, #080604 62%, transparent)",
    },
    vars: {
      "sketch-ink": "#f3e5cf",
      "sketch-paper": "#2b241d",
      "sketch-red": "#ff8064",
      "sketch-blue": "#86bdd6",
      "sketch-yellow": "#edc36b",
      "sketch-green": "#8ac9a1",
    },
  },
  css: `
/* 纸面：两层纤维、一层点阵、两处水渍，全部跟着包令牌走 */
:where([data-star-surface="sketch"]) {
  background-color: var(--star-bg);
  background-image:
    repeating-linear-gradient(
      1.6deg,
      color-mix(in srgb, var(--star-fg) 3.2%, transparent) 0 1px,
      transparent 1px 6px
    ),
    repeating-linear-gradient(
      91deg,
      color-mix(in srgb, var(--star-fg) 2.2%, transparent) 0 1px,
      transparent 1px 9px
    ),
    radial-gradient(
      circle at 86% 12%,
      color-mix(in srgb, var(--star-warning) 9%, transparent),
      transparent 24%
    ),
    radial-gradient(
      circle at 12% 78%,
      color-mix(in srgb, var(--star-info) 7%, transparent),
      transparent 28%
    ),
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--star-fg) 6%, transparent) 1px,
      transparent 0
    );
  background-size: 100% 7px, 100% 11px, 100% 100%, 100% 100%, 12px 12px;
}

:where([data-star-surface="sketch"]) ::selection {
  background: var(--star-selection);
}

/* 卡片：纸片 + 左侧铅笔页边线 + 咖啡渍 + 胶带 */
:where([data-star-surface="sketch"]) [data-star-card],
[data-star-card][data-star-surface="sketch"] {
  overflow: visible;
  isolation: isolate;
  border-width: 2.5px;
  border-color: color-mix(in srgb, var(--star-fg) 42%, var(--star-surface));
  border-radius: 18px 13px 20px 12px / 13px 20px 11px 18px;
  background-color: color-mix(in srgb, var(--star-surface) 88%, var(--star-warning-soft));
  background-image:
    repeating-linear-gradient(
      -1.1deg,
      transparent 0 5px,
      color-mix(in srgb, var(--star-fg) 2.6%, transparent) 5px 6px
    ),
    linear-gradient(
      90deg,
      transparent 0 17px,
      color-mix(in srgb, var(--star-primary) 16%, transparent) 17px 18px,
      transparent 18px
    ),
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--star-fg) 7%, transparent) 1px,
      transparent 0
    ),
    radial-gradient(
      circle at calc(100% - 28px) calc(100% - 28px),
      transparent 0 17px,
      color-mix(in srgb, var(--star-warning) 22%, transparent) 18px 20px,
      transparent 21px
    );
  background-size: 100% 6px, 100% 100%, 9px 9px, 100% 100%;
  box-shadow: var(--star-shadow-card);
  rotate: -0.35deg;
  transition:
    rotate 180ms var(--star-ease-standard),
    translate 180ms var(--star-ease-standard),
    box-shadow 180ms var(--star-ease-standard);
}

/* 内层虚线：外圈墨线，内圈像铅笔复描 */
:where([data-star-surface="sketch"]) [data-star-card]::before,
[data-star-card][data-star-surface="sketch"]::before {
  content: "";
  position: absolute;
  inset: 5px;
  z-index: 0;
  border: 1.5px dashed color-mix(in srgb, var(--star-fg) 28%, transparent);
  border-radius: inherit;
  transform: rotate(-0.25deg);
  opacity: 0.45;
  pointer-events: none;
}

/* 胶带：偏黄半透明，和纸面暖色分开 */
:where([data-star-surface="sketch"]) [data-star-card]::after,
[data-star-card][data-star-surface="sketch"]::after {
  content: "";
  position: absolute;
  top: -13px;
  left: 50%;
  z-index: 3;
  width: 92px;
  height: 25px;
  translate: -50% 0;
  rotate: -2.5deg;
  pointer-events: none;
  background:
    repeating-linear-gradient(
      90deg,
      transparent 0 7px,
      color-mix(in srgb, var(--star-fg) 5%, transparent) 7px 8px
    ),
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--star-warning-soft) 92%, transparent),
      color-mix(in srgb, var(--star-warning) 26%, transparent)
    );
  border-left: 1px dashed color-mix(in srgb, var(--star-fg) 16%, transparent);
  border-right: 1px dashed color-mix(in srgb, var(--star-fg) 16%, transparent);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--star-fg) 12%, transparent);
  opacity: 0.85;
}

:where([data-star-surface="sketch"]) [data-star-card-title] {
  text-decoration: underline wavy color-mix(in srgb, var(--star-primary) 58%, transparent);
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
}

/* 浮层与容器统一纸面；表格内层单独处理，避免把分页也框进去 */
:where([data-star-surface="sketch"]) [data-star-popover],
:where([data-star-surface="sketch"]) [data-star-dialog-panel],
:where([data-star-surface="sketch"]) [data-star-picker-panel],
:where([data-star-surface="sketch"]) [data-star-context-menu],
:where([data-star-surface="sketch"]) [data-star-toast],
:where([data-star-surface="sketch"]) [data-star-accordion][data-variant="bordered"],
:where([data-star-surface="sketch"]) [data-star-calendar] {
  border-width: 2px;
  border-color: color-mix(in srgb, var(--star-fg) 36%, var(--star-surface));
  border-radius: 14px 10px 16px 9px / 10px 16px 9px 14px;
  background-color: color-mix(in srgb, var(--star-surface) 88%, var(--star-warning-soft));
  background-image:
    repeating-linear-gradient(
      -1deg,
      transparent 0 6px,
      color-mix(in srgb, var(--star-fg) 2.6%, transparent) 6px 7px
    ),
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--star-fg) 7%, transparent) 1px,
      transparent 0
    );
  background-size: 100% 7px, 9px 9px;
  box-shadow: var(--star-shadow-pop);
}

:where([data-star-surface="sketch"]) [data-star-table-scroll] {
  border: 2px solid color-mix(in srgb, var(--star-fg) 36%, var(--star-surface));
  border-radius: 14px 10px 16px 9px / 10px 16px 9px 14px;
  background-color: color-mix(in srgb, var(--star-surface) 90%, var(--star-warning-soft));
  background-image: radial-gradient(
    circle at 1px 1px,
    color-mix(in srgb, var(--star-fg) 6%, transparent) 1px,
    transparent 0
  );
  background-size: 9px 9px;
  box-shadow: var(--star-shadow-pop);
}

:where([data-star-surface="sketch"]) [data-star-table] tr {
  border-bottom-style: dashed;
}

:where([data-star-surface="sketch"]) [data-star-table] tbody tr:nth-child(even) {
  background-color: color-mix(in srgb, var(--star-info-soft) 46%, transparent);
}

:where([data-star-surface="sketch"]) [data-star-table] thead tr {
  border-bottom-width: 2px;
}

/* 表头像荧光笔扫过的一行 */
:where([data-star-surface="sketch"]) [data-star-table] th {
  background-image: linear-gradient(
    180deg,
    transparent 18%,
    color-mix(in srgb, var(--star-warning) 26%, transparent) 18% 88%,
    transparent 88%
  );
}

:where([data-star-surface="sketch"]) [data-star-accordion] [data-state] {
  border-bottom-style: dashed;
}

:where([data-star-surface="sketch"]) [data-star-tabs-list] {
  border-bottom-style: dashed;
}

:where([data-star-surface="sketch"]) [data-star-tabs-indicator] {
  border-radius: 7px 5px 8px 4px / 5px 8px 4px 7px;
  box-shadow: 2px 2px 0 -1px color-mix(in srgb, var(--star-fg) 18%, transparent);
}

/* 按钮：虚线墨框 + 马克笔底 + 硬投影 */
:where([data-star-surface="sketch"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):not(.absolute):not(.fixed):not(.sticky) {
  position: relative;
  border-width: 2px;
  border-style: dashed;
  border-color: color-mix(in srgb, var(--star-fg) 42%, var(--star-surface));
  border-radius: 10px 7px 11px 6px / 7px 11px 6px 10px;
  background-image: linear-gradient(
    100deg,
    transparent 0 8%,
    color-mix(in srgb, currentColor 6%, transparent) 8% 92%,
    transparent 92%
  );
  box-shadow: 3px 3px 0 -1px color-mix(in srgb, var(--star-fg) 20%, transparent);
  rotate: -0.6deg;
  transition:
    rotate 160ms var(--star-ease-standard),
    translate 160ms var(--star-ease-standard),
    box-shadow 160ms var(--star-ease-standard),
    background-color 160ms var(--star-ease-standard);
}

:where([data-star-surface="sketch"])
  [data-star-button]:not([data-type="primary"]):not([data-type="danger"]):not(
    [data-danger="true"]
  ):not([data-type="text"]):not([data-type="link"]) {
  background-color: color-mix(in srgb, var(--star-surface) 82%, var(--star-warning-soft));
}

:where([data-star-surface="sketch"]) [data-star-button][data-type="primary"] {
  border-color: color-mix(in srgb, var(--star-primary) 55%, var(--star-fg));
  box-shadow: 3px 3px 0 -1px color-mix(in srgb, var(--star-primary) 45%, transparent);
}

:where([data-star-surface="sketch"]) [data-star-button][data-type="danger"],
:where([data-star-surface="sketch"]) [data-star-button][data-danger="true"] {
  border-color: color-mix(in srgb, var(--star-danger) 60%, var(--star-fg));
  box-shadow: 3px 3px 0 -1px color-mix(in srgb, var(--star-danger) 45%, transparent);
}

:where([data-star-surface="sketch"]) [data-star-button][data-type="link"] {
  text-decoration: underline wavy color-mix(in srgb, var(--star-primary) 55%, transparent);
  text-underline-offset: 4px;
}

/* 输入与选择器只留下手绘底线 */
:where([data-star-surface="sketch"]) [data-star-input],
:where([data-star-surface="sketch"]) [data-star-select] [role="combobox"] {
  border: 0;
  border-bottom: 2px dashed color-mix(in srgb, var(--star-fg) 38%, transparent);
  border-radius: 0;
  background-color: transparent;
  background-image: linear-gradient(
    180deg,
    transparent 65%,
    color-mix(in srgb, var(--star-warning) 10%, transparent)
  );
  box-shadow: none;
}

:where([data-star-surface="sketch"]) [data-star-input]:focus,
:where([data-star-surface="sketch"]) [data-star-input]:focus-within,
:where([data-star-surface="sketch"]) [data-star-select] [role="combobox"]:focus-visible {
  border-bottom-color: var(--star-primary);
  outline: 2px dashed color-mix(in srgb, var(--star-primary) 55%, transparent);
  outline-offset: 3px;
}

:where([data-star-surface="sketch"]) [data-star-input][data-status="error"],
:where([data-star-surface="sketch"])
  [data-star-select]
  [role="combobox"][data-status="error"] {
  border-bottom-color: var(--star-danger);
}

:where([data-star-surface="sketch"]) [data-star-input][data-status="warning"],
:where([data-star-surface="sketch"])
  [data-star-select]
  [role="combobox"][data-status="warning"] {
  border-bottom-color: var(--star-warning);
}

:where([data-star-surface="sketch"]) [data-star-input][data-status="success"],
:where([data-star-surface="sketch"])
  [data-star-select]
  [role="combobox"][data-status="success"] {
  border-bottom-color: var(--star-success);
}

/* 标签与徽标像贴在纸上的马克笔色块 */
:where([data-star-surface="sketch"]) [data-star-tag] {
  border-style: dashed;
  background-image: linear-gradient(
    180deg,
    transparent 52%,
    color-mix(in srgb, currentColor 16%, transparent) 52% 92%,
    transparent 92%
  );
  box-shadow: 2px 2px 0 -1px color-mix(in srgb, var(--star-fg) 16%, transparent);
  rotate: -0.8deg;
}

:where([data-star-surface="sketch"]) [data-star-tag]:nth-child(3n) {
  rotate: 0.7deg;
}

:where([data-star-surface="sketch"]) [data-star-tag][data-shape="rect"] {
  border-width: 1.5px;
  border-color: color-mix(in srgb, currentColor 55%, transparent);
  border-radius: 7px 5px 8px 4px / 5px 8px 4px 7px;
}

:where([data-star-surface="sketch"]) [data-star-badge] {
  border-style: dashed;
  rotate: -1deg;
}

@media (prefers-reduced-motion: no-preference) {
  :where([data-star-surface="sketch"]) [data-star-card]:hover {
    rotate: 0.15deg;
    translate: 0 -2px;
    box-shadow: 6px 6px 0 -1px color-mix(in srgb, var(--star-fg) 24%, transparent);
  }

  :where([data-star-surface="sketch"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
    rotate: 0.8deg;
    translate: 0 -2px;
    box-shadow: 5px 5px 0 -1px color-mix(in srgb, var(--star-fg) 22%, transparent);
  }

  :where([data-star-surface="sketch"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
    rotate: -1deg;
    translate: 2px 2px;
    box-shadow: 1px 1px 0 -1px color-mix(in srgb, var(--star-fg) 18%, transparent);
  }
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="sketch"]) [data-star-card],
  :where([data-star-surface="sketch"]) [data-star-button],
  :where([data-star-surface="sketch"]) [data-star-tag],
  :where([data-star-surface="sketch"]) [data-star-badge] {
    rotate: 0deg;
    translate: none;
    transition: none;
  }
}

/* 320 档卡片本身已接近容器宽度，去掉旋转并收窄硬投影，避免 1–5px 横向溢出 */
@media (max-width: 360px) {
  :where([data-star-surface="sketch"]) [data-star-card],
  [data-star-card][data-star-surface="sketch"] {
    rotate: 0deg;
    box-shadow: 2px 2px 0 -1px color-mix(in srgb, var(--star-fg) 20%, transparent);
  }

  :where([data-star-surface="sketch"]) [data-star-tag],
  :where([data-star-surface="sketch"]) [data-star-badge] {
    rotate: 0deg;
  }
}

/* 带角标的图标按钮：解除玻璃/材质层裁切，角标锚在按钮右上角外沿 */
:where([data-star-surface="sketch"]) [data-star-button][data-has-badge] {
  overflow: visible !important;
}
`,
});

import { defineStylePack } from "../style-pack";
import { PIXEL_MATERIAL_ICONS } from "./icons/pixel";

const pixelRadius = { xs: 0, sm: 0, md: 0, lg: 0, full: 0 } as const;
const pixelFonts = {
  sans: '"Courier New", ui-monospace, "Cascadia Code", monospace',
  mono: '"Courier New", ui-monospace, "Cascadia Code", monospace',
} as const;
const pixelMotion = {
  "duration-instant": 1,
  "duration-fast": 1,
  duration: 1,
  "duration-slow": 1,
} as const;

/** 像素艺术：0 圆角、4px 墨框、硬阴影与瞬间状态切换。 */
export const pixelStylePack = defineStylePack({
  id: "pixel",
  iconStyle: "pixel",
  icons: PIXEL_MATERIAL_ICONS,
  label: "像素艺术",
  description: "8-bit 调色板、零圆角、4px 墨框与硬切状态",
  builtin: true,
  tone: "both",
  transition: { effect: "none" },
  design: {
    colors: {
      bg: "#ffffff",
      surface: "#ffffff",
      "surface-2": "color-mix(in srgb, #1a1c2c 6%, #ffffff)",
      "surface-3": "color-mix(in srgb, #1a1c2c 11%, #ffffff)",
      border: "#1a1c2c",
      "border-strong": "#1a1c2c",
      fg: "#1a1c2c",
      "fg-2": "color-mix(in srgb, #1a1c2c 82%, #ffffff)",
      "fg-3": "color-mix(in srgb, #1a1c2c 58%, #ffffff)",
      primary: "#e60045",
      "primary-hover": "#29adff",
      "primary-fg": "#ffffff",
      "primary-soft": "color-mix(in srgb, #e60045 15%, #ffffff)",
      ring: "#29adff",
      danger: "#e60045",
      "danger-hover": "#cc003d",
      "danger-fg": "#ffffff",
      "danger-ring": "#29adff",
      "danger-soft": "color-mix(in srgb, #e60045 13%, #ffffff)",
      success: "#00a829",
      "success-soft": "color-mix(in srgb, #00e436 22%, #ffffff)",
      warning: "#a37b00",
      "warning-soft": "color-mix(in srgb, #ffec27 34%, #ffffff)",
      info: "#0078b8",
      "info-soft": "color-mix(in srgb, #29adff 20%, #ffffff)",
      "info-ring": "#29adff",
      "success-hover": "#009d26",
      "success-fg": "#ffffff",
      "success-ring": "#29adff",
      "warning-hover": "#947000",
      "warning-fg": "#ffffff",
      "warning-ring": "#29adff",
      "info-hover": "#006aa2",
      "info-fg": "#ffffff",
      overlay: "rgb(26 28 44 / 0.58)",
      selection: "color-mix(in srgb, #ffec27 58%, transparent)",
      "scrollbar-thumb": "#1a1c2c",
      "scrollbar-thumb-hover": "#ff004d",
      "scrollbar-track": "#ffffff",
    },
    radius: pixelRadius,
    fonts: pixelFonts,
    shadows: {
      raise: "2px 2px 0 #1a1c2c",
      card: "4px 4px 0 #1a1c2c",
      pop: "6px 6px 0 #1a1c2c",
      float: "8px 8px 0 #1a1c2c",
    },
    motion: pixelMotion,
    vars: {
      "pixel-ink": "#1a1c2c",
      "pixel-paper": "#ffffff",
      "pixel-red": "#ff004d",
      "pixel-green": "#00e436",
      "pixel-blue": "#29adff",
      "pixel-yellow": "#ffec27",
      "pixel-deep": "#1a1c2c",
    },
  },
  darkDesign: {
    colors: {
      bg: "#12141f",
      surface: "#1a1c2c",
      "surface-2": "#23263a",
      "surface-3": "#2c3048",
      border: "#ffffff",
      "border-strong": "#ffffff",
      fg: "#ffffff",
      "fg-2": "#d7d9ef",
      "fg-3": "#9fa4c4",
      primary: "#e60045",
      "primary-hover": "#29adff",
      "primary-fg": "#ffffff",
      "primary-soft": "#451a2b",
      ring: "#29adff",
      danger: "#ff004d",
      "danger-hover": "#ff3d73",
      "danger-fg": "#ffffff",
      "danger-ring": "#29adff",
      "danger-soft": "#3a1020",
      success: "#00e436",
      "success-soft": "#10361c",
      warning: "#ffec27",
      "warning-soft": "#37320c",
      info: "#29adff",
      "info-soft": "#102a40",
      "info-ring": "#29adff",
      "success-hover": "#31e95c",
      "success-fg": "#16181d",
      "success-ring": "#29adff",
      "warning-hover": "#fff266",
      "warning-fg": "#16181d",
      "warning-ring": "#29adff",
      "info-hover": "#40b6ff",
      "info-fg": "#16181d",
      overlay: "rgb(5 6 12 / 0.7)",
      selection: "color-mix(in srgb, #ffec27 46%, transparent)",
      "scrollbar-thumb": "#ffffff",
      "scrollbar-thumb-hover": "#ff004d",
      "scrollbar-track": "#1a1c2c",
    },
    radius: pixelRadius,
    fonts: pixelFonts,
    shadows: {
      raise: "2px 2px 0 #000000",
      card: "4px 4px 0 #000000",
      pop: "6px 6px 0 #000000",
      float: "8px 8px 0 #000000",
    },
    motion: pixelMotion,
    vars: {
      "pixel-ink": "#ffffff",
      "pixel-paper": "#1a1c2c",
      "pixel-red": "#ff004d",
      "pixel-green": "#00e436",
      "pixel-blue": "#29adff",
      "pixel-yellow": "#ffec27",
      "pixel-deep": "#1a1c2c",
    },
  },
  css: `
:where([data-star-surface="pixel"]) {
  image-rendering: pixelated;
  background-color: var(--star-bg);
  background-image:
    linear-gradient(
      45deg,
      color-mix(in srgb, var(--star-fg) 5%, transparent) 25%,
      transparent 25% 75%,
      color-mix(in srgb, var(--star-fg) 5%, transparent) 75%
    ),
    linear-gradient(
      45deg,
      color-mix(in srgb, var(--star-fg) 5%, transparent) 25%,
      transparent 25% 75%,
      color-mix(in srgb, var(--star-fg) 5%, transparent) 75%
    );
  background-size: 24px 24px;
  background-position: 0 0, 12px 12px;
}

:where([data-star-surface="pixel"]) ::selection {
  background: var(--star-selection);
}

/* 所有交互都是状态机：硬切，没有过渡 */
:where([data-star-surface="pixel"]) [data-star-button],
:where([data-star-surface="pixel"]) [data-star-card],
:where([data-star-surface="pixel"]) [data-star-input],
:where([data-star-surface="pixel"]) [data-star-tag],
:where([data-star-surface="pixel"]) [data-star-badge],
:where([data-star-surface="pixel"]) [data-star-accordion],
:where([data-star-surface="pixel"]) [data-star-tabs-trigger],
:where([data-star-surface="pixel"]) [data-star-select] [role="combobox"] {
  transition: none;
  animation: none;
}

:where([data-star-surface="pixel"]) [data-star-card],
[data-star-card][data-star-surface="pixel"] {
  border-width: 4px;
  border-color: var(--star-border);
  border-radius: 0;
  background-color: var(--star-surface);
  background-image: none;
  box-shadow: var(--star-shadow-card);
}

:where([data-star-surface="pixel"]) [data-star-card]:hover,
[data-star-card][data-star-surface="pixel"]:hover {
  border-color: var(--star-primary);
  box-shadow: 4px 4px 0 var(--star-primary);
}

:where([data-star-surface="pixel"]) [data-star-card-title] {
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

:where([data-star-surface="pixel"]) [data-star-popover],
:where([data-star-surface="pixel"]) [data-star-dialog-panel],
:where([data-star-surface="pixel"]) [data-star-picker-panel],
:where([data-star-surface="pixel"]) [data-star-context-menu],
:where([data-star-surface="pixel"]) [data-star-toast],
:where([data-star-surface="pixel"]) [data-star-accordion][data-variant="bordered"],
:where([data-star-surface="pixel"]) [data-star-table-scroll] {
  border: 4px solid var(--star-border);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: var(--star-shadow-pop);
}

:where([data-star-surface="pixel"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):not(.absolute):not(.fixed):not(.sticky) {
  position: relative;
  border-width: 4px;
  border-color: var(--star-border);
  border-radius: 0;
  box-shadow: 4px 4px 0 var(--star-border);
  font-family: var(--star-font-mono);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

:where([data-star-surface="pixel"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  border-color: var(--star-border);
  background-color: var(--star-primary-hover);
  color: var(--star-pixel-deep);
  box-shadow: 4px 4px 0 var(--star-primary);
}

:where([data-star-surface="pixel"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  translate: 4px 4px;
  box-shadow: none;
}

:where([data-star-surface="pixel"]) [data-star-input],
:where([data-star-surface="pixel"]) [data-star-select] [role="combobox"] {
  border-width: 4px;
  border-color: var(--star-border);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: none;
}

:where([data-star-surface="pixel"]) [data-star-input]:focus,
:where([data-star-surface="pixel"]) [data-star-input]:focus-within,
:where([data-star-surface="pixel"]) [data-star-select] [role="combobox"]:focus-visible {
  border-color: var(--star-border);
  outline: none;
  box-shadow: inset 0 0 0 2px var(--star-info);
}

:where([data-star-surface="pixel"]) [data-star-tag],
:where([data-star-surface="pixel"]) [data-star-badge] {
  border: 2px solid var(--star-border);
  border-radius: 0;
  font-family: var(--star-font-mono);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow: 2px 2px 0 var(--star-border);
}

:where([data-star-surface="pixel"]) [data-star-table] {
  border-collapse: collapse;
}

:where([data-star-surface="pixel"]) [data-star-table] th {
  border: 2px solid var(--star-border);
  background-color: var(--star-fg);
  color: var(--star-bg);
  font-family: var(--star-font-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

:where([data-star-surface="pixel"]) [data-star-table] td {
  border: 2px solid var(--star-border);
}

:where([data-star-surface="pixel"]) [data-star-table] tbody tr:hover {
  background-color: var(--star-warning-soft);
}

:where([data-star-surface="pixel"]) [data-star-tabs-list] {
  border-bottom: 4px solid var(--star-border);
}

:where([data-star-surface="pixel"]) [data-star-tabs-indicator] {
  border-radius: 0;
  background-color: var(--star-primary);
}

:where([data-star-surface="pixel"]) [data-star-accordion] [data-state] {
  border-bottom: 2px solid var(--star-border);
}

/* 像素语言不做连续描线与弹性过冲：勾直接出现，星星直接落位 */
:where([data-star-surface="pixel"]) [data-star-check-mark] {
  animation: none !important;
  stroke-dashoffset: 0;
}

:where([data-star-surface="pixel"]) [data-star-rate-item][data-pop="true"] {
  animation: none !important;
}

/* 带角标的图标按钮：解除玻璃/材质层裁切，角标锚在按钮右上角外沿 */
:where([data-star-surface="pixel"]) [data-star-button][data-has-badge] {
  overflow: visible !important;
}
`,
});

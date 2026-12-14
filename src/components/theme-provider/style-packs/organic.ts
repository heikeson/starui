import { defineStylePack } from "../style-pack";
import { ORGANIC_MATERIAL_ICONS } from "./icons/organic";
import { revealSurfaceTransitionCss } from "../surface-transition-css";

const organicRadius = { xs: 10, sm: 16, md: 20, lg: 32, full: 999 } as const;
const organicFonts = {
  sans: '"Inter", -apple-system, "Segoe UI", system-ui, sans-serif',
} as const;

/** 自然有机：暖米底、亚麻卡、织物噪点、大圆角与 blob 标签。 */
export const organicStylePack = defineStylePack({
  id: "organic",
  iconStyle: "organic",
  icons: ORGANIC_MATERIAL_ICONS,
  label: "自然有机",
  labelEn: "Organic",
  description: "暖米纸感、亚麻纤维、大圆角与 blob 标签",
  descriptionEn: "Warm paper feel, linen fibers, large radii and blob tags",
  builtin: true,
  tone: "both",
  transition: {
    effect: "reveal",
    duration: 300,
    css: revealSurfaceTransitionCss,
  },
  design: {
    colors: {
      bg: "#faf6f1",
      surface: "#e9e0d4",
      "surface-2": "#f3ece2",
      "surface-3": "#dfd3c2",
      border: "color-mix(in srgb, #5c4033 20%, transparent)",
      "border-strong": "color-mix(in srgb, #5c4033 38%, transparent)",
      fg: "#5c4033",
      "fg-2": "#785747",
      "fg-3": "#9b8170",
      primary: "#5c4033",
      "primary-hover": "#6f5142",
      "primary-fg": "#fbf7f0",
      "primary-soft": "#e7ddd2",
      ring: "color-mix(in srgb, #8b9d77 42%, transparent)",
      danger: "#b5654f",
      "danger-hover": "#9d5440",
      "danger-fg": "#fff9f4",
      "danger-ring": "color-mix(in srgb, #b5654f 36%, transparent)",
      "danger-soft": "#f0d9d2",
      success: "#597245",
      "success-soft": "#dfe5d4",
      warning: "#bd8a57",
      "warning-soft": "#f2e2cf",
      info: "#75a191",
      "info-soft": "#d9e7e2",
      "info-ring": "color-mix(in srgb, #75a191 36%, transparent)",
      "success-hover": "#7a8e6a",
      "success-fg": "#faf6f1",
      "success-ring": "color-mix(in srgb, #8b9d77 20%, transparent)",
      "warning-hover": "#caa279",
      "warning-fg": "#16181d",
      "warning-ring": "color-mix(in srgb, #8b9d77 20%, transparent)",
      "info-hover": "#91b4a7",
      "info-fg": "#16181d",
      overlay: "rgb(92 64 51 / 0.42)",
      selection: "color-mix(in srgb, #8b9d77 24%, transparent)",
      "scrollbar-thumb": "#c3ae97",
      "scrollbar-thumb-hover": "#a99076",
      "scrollbar-track": "#f3ece2",
    },
    radius: organicRadius,
    fonts: organicFonts,
    shadows: {
      raise: "0 2px 6px color-mix(in srgb, #5c4033 7%, transparent)",
    card: "0 8px 24px color-mix(in srgb, #5c4033 8%, transparent)",
      pop: "0 18px 42px color-mix(in srgb, #5c4033 14%, transparent)",
      float: "0 24px 56px color-mix(in srgb, #5c4033 16%, transparent)",
    },
    motion: { duration: 300, "duration-fast": 200, "duration-slow": 360 },
    vars: {
      "organic-bark": "#5c4033",
      "organic-cream": "#faf6f1",
      "organic-linen": "#e9e0d4",
      "organic-sage": "#8b9d77",
      "organic-terracotta": "#d4a373",
      "organic-lake": "#75a191",
      "organic-serif": 'Fraunces, Georgia, "Songti SC", "STSong", serif',
    },
  },
  darkDesign: {
    colors: {
      bg: "#221a15",
      surface: "#2e241d",
      "surface-2": "#372b22",
      "surface-3": "#413329",
      border: "color-mix(in srgb, #f4e9dc 18%, transparent)",
      "border-strong": "color-mix(in srgb, #f4e9dc 32%, transparent)",
      fg: "#f4e9dc",
      "fg-2": "#cdbba8",
      "fg-3": "#a88f79",
      primary: "#d9c7b6",
      "primary-hover": "#e8d9ca",
      "primary-fg": "#221a15",
      "primary-soft": "#4a3a2e",
      ring: "color-mix(in srgb, #a8b795 40%, transparent)",
      danger: "#d98872",
      "danger-hover": "#e7a18d",
      "danger-fg": "#2b140e",
      "danger-ring": "color-mix(in srgb, #d98872 36%, transparent)",
      "danger-soft": "#4a2820",
      success: "#a8b795",
      "success-soft": "#34402e",
      warning: "#d3a06c",
      "warning-soft": "#46331f",
      info: "#8db8a8",
      "info-soft": "#243832",
      "info-ring": "color-mix(in srgb, #8db8a8 36%, transparent)",
      "success-hover": "#bbc7ac",
      "success-fg": "#16181d",
      "success-ring": "color-mix(in srgb, #8b9d77 20%, transparent)",
      "warning-hover": "#ddb58c",
      "warning-fg": "#16181d",
      "warning-ring": "color-mix(in srgb, #8b9d77 20%, transparent)",
      "info-hover": "#a6c8bb",
      "info-fg": "#16181d",
      overlay: "rgb(10 7 5 / 0.68)",
      selection: "color-mix(in srgb, #a8b795 30%, transparent)",
      "scrollbar-thumb": "#6d5847",
      "scrollbar-thumb-hover": "#866b56",
      "scrollbar-track": "#2e241d",
    },
    radius: organicRadius,
    fonts: organicFonts,
    shadows: {
      raise: "0 2px 6px rgb(8 5 3 / 0.24)",
    card: "0 8px 24px rgb(8 5 3 / 0.28)",
      pop: "0 18px 42px rgb(8 5 3 / 0.38)",
      float: "0 24px 56px rgb(8 5 3 / 0.44)",
    },
    motion: { duration: 300, "duration-fast": 200, "duration-slow": 360 },
    vars: {
      "organic-bark": "#f4e9dc",
      "organic-cream": "#221a15",
      "organic-linen": "#2e241d",
      "organic-sage": "#a8b795",
      "organic-terracotta": "#d9a878",
      "organic-lake": "#8db8a8",
      "organic-serif": 'Fraunces, Georgia, "Songti SC", "STSong", serif',
    },
  },
  css: `
/* 织物噪点：极细斜纹 + 点阵，面积大但不形成明显图案 */
:where([data-star-surface="organic"]) {
  background-color: var(--star-bg);
  background-image:
    radial-gradient(
      circle at 14% 6%,
      color-mix(in srgb, var(--star-organic-terracotta) 10%, transparent),
      transparent 38%
    ),
    radial-gradient(
      circle at 88% 92%,
      color-mix(in srgb, var(--star-organic-sage) 10%, transparent),
      transparent 42%
    ),
    repeating-linear-gradient(
      26deg,
      color-mix(in srgb, var(--star-fg) 2.4%, transparent) 0 1px,
      transparent 1px 5px
    ),
    repeating-linear-gradient(
      -64deg,
      color-mix(in srgb, var(--star-fg) 1.8%, transparent) 0 1px,
      transparent 1px 7px
    );
  background-size: 100% 100%, 100% 100%, 100% 100%, 100% 100%;
}

:where([data-star-surface="organic"]) ::selection {
  background: var(--star-selection);
}

:where([data-star-surface="organic"]) [data-star-card],
[data-star-card][data-star-surface="organic"] {
  border: 0;
  border-radius: var(--star-radius-lg);
  background-color: var(--star-surface);
  background-image:
    repeating-linear-gradient(
      8deg,
      transparent 0 5px,
      color-mix(in srgb, var(--star-fg) 3%, transparent) 5px 6px
    ),
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--star-fg) 4%, transparent) 1px,
      transparent 0
    );
  background-size: 100% 6px, 7px 7px;
  box-shadow: var(--star-shadow-card);
  transition:
    background-color 300ms var(--star-ease-out),
    box-shadow 300ms var(--star-ease-out);
}

:where([data-star-surface="organic"]) [data-star-card]:hover,
[data-star-card][data-star-surface="organic"]:hover {
  background-color: color-mix(in srgb, var(--star-surface) 88%, var(--star-primary));
}

:where([data-star-surface="organic"]) [data-star-card-title] {
  font-family: var(--star-organic-serif);
  font-weight: 500;
  letter-spacing: -0.01em;
}

:where([data-star-surface="organic"]) [data-star-popover],
:where([data-star-surface="organic"]) [data-star-dialog-panel],
:where([data-star-surface="organic"]) [data-star-picker-panel],
:where([data-star-surface="organic"]) [data-star-context-menu],
:where([data-star-surface="organic"]) [data-star-toast],
:where([data-star-surface="organic"]) [data-star-accordion][data-variant="bordered"],
:where([data-star-surface="organic"]) [data-star-table-scroll],
:where([data-star-surface="organic"]) [data-star-calendar] {
  border: 0;
  border-radius: var(--star-radius-lg);
  background-color: var(--star-surface);
  box-shadow: var(--star-shadow-pop);
}

:where([data-star-surface="organic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  border: 0;
  border-radius: var(--star-radius-full);
  font-weight: 500;
  letter-spacing: 0.02em;
  transition:
    background-color 300ms var(--star-ease-out),
    color 300ms var(--star-ease-out);
}

:where([data-star-surface="organic"]) [data-star-button][data-type="primary"]:hover {
  background-color: color-mix(in srgb, var(--star-primary) 90%, var(--star-bg));
}

:where([data-star-surface="organic"]) [data-star-button][data-type="primary"]:active {
  background-color: var(--star-success);
}

:where([data-star-surface="organic"]) [data-star-input],
:where([data-star-surface="organic"]) [data-star-select] [role="combobox"] {
  border-width: 1px;
  border-color: var(--star-border);
  border-radius: var(--star-radius-md);
  background-color: var(--star-bg);
  box-shadow: none;
}

:where([data-star-surface="organic"]) [data-star-input]:focus,
:where([data-star-surface="organic"]) [data-star-input]:focus-within,
:where([data-star-surface="organic"]) [data-star-select] [role="combobox"]:focus-visible {
  border-color: var(--star-primary);
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--star-primary) 22%, transparent);
}

:where([data-star-surface="organic"]) [data-star-tag],
:where([data-star-surface="organic"]) [data-star-badge] {
  border: 0;
  border-radius: 60% 40% 55% 45% / 45% 55% 45% 55%;
  font-weight: 500;
}

:where([data-star-surface="organic"]) [data-star-tag][data-shape="rect"] {
  border-radius: var(--star-radius-sm);
}

:where([data-star-surface="organic"]) [data-star-table] {
  border-collapse: separate;
  border-spacing: 0;
}

:where([data-star-surface="organic"]) [data-star-table] th {
  border: 0;
  background-color: color-mix(in srgb, var(--star-surface) 86%, var(--star-primary));
  font-weight: 500;
  letter-spacing: 0.12em;
}

:where([data-star-surface="organic"]) [data-star-table] td {
  border: 0;
  border-top: 1px solid var(--star-border);
}

:where([data-star-surface="organic"]) [data-star-table] tbody tr:hover {
  background-color: color-mix(in srgb, var(--star-primary) 10%, transparent);
}

:where([data-star-surface="organic"]) [data-star-tabs-list] {
  border: 0;
  border-radius: var(--star-radius-full);
  background-color: color-mix(in srgb, var(--star-surface) 70%, transparent);
}

:where([data-star-surface="organic"]) [data-star-tabs-indicator] {
  border-radius: var(--star-radius-full);
  background-color: var(--star-primary-soft);
}

:where([data-star-surface="organic"]) [data-star-accordion] [data-state] {
  border-bottom: 1px solid var(--star-border);
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="organic"]) [data-star-card],
  :where([data-star-surface="organic"]) [data-star-button] {
    transition: none;
  }
}
`,
});

import { defineStylePack } from "../style-pack";
import { NEUMORPHIC_MATERIAL_ICONS } from "./icons/neumorphic";

const neumorphicDesign = {
  colors: {
    bg: "#e0e5ec",
    surface: "#e0e5ec",
    "surface-2": "#e0e5ec",
    "surface-3": "#d7dde6",
    border: "#e0e5ec",
    "border-strong": "#c4cbd6",
    fg: "#3d4451",
    "fg-2": "#5b6370",
    "fg-3": "#8b95a6",
    primary: "#6d5dfc",
    "primary-hover": "#5a4ae8",
    "primary-fg": "#ffffff",
    "primary-soft": "#e5e2ff",
    ring: "color-mix(in srgb, #6d5dfc 44%, transparent)",
    danger: "#e05c5c",
    "danger-hover": "#cc4a4a",
    "danger-fg": "#ffffff",
    "danger-ring": "color-mix(in srgb, #e05c5c 38%, transparent)",
    "danger-soft": "#ffe4e4",
    success: "#319f96",
    "success-soft": "#dff6f4",
    warning: "#b77a36",
    "warning-soft": "#fbe9d8",
    info: "#5470d8",
    "info-soft": "#e5eaff",
    "info-ring": "color-mix(in srgb, #5470d8 38%, transparent)",
    "success-hover": "#319f96",
    "success-fg": "#3d4451",
    "success-ring": "#6d5dfc",
    "warning-hover": "#b77a36",
    "warning-fg": "#16181d",
    "warning-ring": "#6d5dfc",
    "info-hover": "#5470d8",
    "info-fg": "#ffffff",
    overlay: "rgb(61 68 81 / 0.42)",
    selection: "color-mix(in srgb, #6d5dfc 22%, transparent)",
    "scrollbar-thumb": "#c4cbd6",
    "scrollbar-thumb-hover": "#aab3c1",
    "scrollbar-track": "#e0e5ec",
  },
  radius: { xs: 10, sm: 14, md: 16, lg: 24, full: 999 },
  fonts: {
    sans: '"Inter", "Nunito", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  shadows: {
    raise: "2px 2px 5px var(--star-neu-dark), -2px -2px 5px var(--star-neu-light)",
    card: "8px 8px 16px var(--star-neu-dark), -8px -8px 16px var(--star-neu-light)",
    pop: "12px 12px 24px var(--star-neu-dark), -12px -12px 24px var(--star-neu-light)",
    float: "16px 16px 32px var(--star-neu-dark), -16px -16px 32px var(--star-neu-light)",
  },
  motion: { duration: 200, "duration-fast": 160, "duration-slow": 260 },
  vars: {
    "neu-base": "#e0e5ec",
    "neu-light": "#ffffff",
    "neu-dark": "#b8bcc2",
  },
} as const;

/** 新拟物：与背景同色，光源固定左上，凸起与凹陷只由双阴影表达。 */
export const neumorphicStylePack = defineStylePack({
  id: "neumorphic",
  iconStyle: "neumorphic",
  icons: NEUMORPHIC_MATERIAL_ICONS,
  label: "新拟物",
  labelEn: "Neumorphic",
  description: "同色材质、左上高光与右下暗影、按压翻成凹陷",
  descriptionEn: "Same-color surfaces, top-left highlight and bottom-right shadow; press inverts to inset",
  builtin: true,
  tone: "both",
  transition: { effect: "crossfade", duration: 260 },
  design: neumorphicDesign,
  // 新拟物依赖浅色基底；暗色模式下也保持同一套光照，避免出现没有光源的脏灰
  darkDesign: neumorphicDesign,
  css: `
:where([data-star-surface="neumorphic"]) {
  color-scheme: light;
  background-color: var(--star-bg);
  background-image:
    radial-gradient(
      circle at 16% 4%,
      color-mix(in srgb, var(--star-neu-light) 62%, transparent),
      transparent 44%
    ),
    radial-gradient(
      circle at 86% 104%,
      color-mix(in srgb, var(--star-neu-dark) 36%, transparent),
      transparent 48%
    );
}

:where([data-star-surface="neumorphic"]) ::selection {
  background: var(--star-selection);
}

:where([data-star-surface="neumorphic"]) [data-star-card],
[data-star-card][data-star-surface="neumorphic"] {
  border: 0;
  border-radius: var(--star-radius-lg);
  background-color: var(--star-bg);
  box-shadow: var(--star-shadow-card);
  transition:
    box-shadow 200ms var(--star-ease-out),
    translate 200ms var(--star-ease-out);
}

:where([data-star-surface="neumorphic"]) [data-star-card]:hover,
[data-star-card][data-star-surface="neumorphic"]:hover {
  translate: 0 -2px;
  box-shadow: 4px 4px 8px var(--star-neu-dark), -4px -4px 8px var(--star-neu-light);
}

:where([data-star-surface="neumorphic"]) [data-star-card-title] {
  font-weight: 600;
}

:where([data-star-surface="neumorphic"]) [data-star-popover],
:where([data-star-surface="neumorphic"]) [data-star-dialog-panel],
:where([data-star-surface="neumorphic"]) [data-star-picker-panel],
:where([data-star-surface="neumorphic"]) [data-star-context-menu],
:where([data-star-surface="neumorphic"]) [data-star-toast],
:where([data-star-surface="neumorphic"]) [data-star-accordion][data-variant="bordered"],
:where([data-star-surface="neumorphic"]) [data-star-table-scroll],
:where([data-star-surface="neumorphic"]) [data-star-calendar] {
  border: 0;
  border-radius: var(--star-radius-lg);
  background-color: var(--star-bg);
  box-shadow: var(--star-shadow-pop);
}

:where([data-star-surface="neumorphic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  border: 0;
  border-radius: var(--star-radius-md);
  box-shadow: 8px 8px 16px var(--star-neu-dark), -8px -8px 16px var(--star-neu-light);
  font-weight: 500;
  transition:
    box-shadow 200ms var(--star-ease-out),
    translate 200ms var(--star-ease-out);
}

:where([data-star-surface="neumorphic"])
  [data-star-button]:not([data-type="primary"]):not([data-type="danger"]):not(
    [data-danger="true"]
  ):not([data-type="text"]):not([data-type="link"]) {
  background-color: var(--star-bg);
  color: var(--star-fg);
}

:where([data-star-surface="neumorphic"]) [data-star-button][data-type="primary"] {
  box-shadow:
    7px 7px 16px color-mix(in srgb, var(--star-primary) 30%, var(--star-neu-dark)),
    -7px -7px 16px var(--star-neu-light);
}

:where([data-star-surface="neumorphic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  translate: 0 -1px;
  box-shadow: 3px 3px 7px var(--star-neu-dark), -3px -3px 7px var(--star-neu-light);
}

:where([data-star-surface="neumorphic"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  translate: 0;
  box-shadow:
    inset 4px 4px 8px var(--star-neu-dark),
    inset -4px -4px 8px var(--star-neu-light);
}

:where([data-star-surface="neumorphic"]) [data-star-input],
:where([data-star-surface="neumorphic"]) [data-star-select] [role="combobox"] {
  border: 0;
  border-radius: var(--star-radius-md);
  background-color: var(--star-bg);
  box-shadow:
    inset 5px 5px 10px var(--star-neu-dark),
    inset -5px -5px 10px var(--star-neu-light);
}

:where([data-star-surface="neumorphic"]) [data-star-input]:focus,
:where([data-star-surface="neumorphic"]) [data-star-input]:focus-within,
:where([data-star-surface="neumorphic"]) [data-star-select] [role="combobox"]:focus-visible {
  outline: none;
  box-shadow:
    inset 5px 5px 10px color-mix(in srgb, var(--star-primary) 16%, var(--star-neu-dark)),
    inset -5px -5px 10px var(--star-neu-light),
    0 0 0 3px color-mix(in srgb, var(--star-primary) 18%, transparent);
}

:where([data-star-surface="neumorphic"]) [data-star-tag],
:where([data-star-surface="neumorphic"]) [data-star-badge] {
  border: 0;
  border-radius: var(--star-radius-full);
  box-shadow: 2px 2px 5px var(--star-neu-dark), -2px -2px 5px var(--star-neu-light);
}

:where([data-star-surface="neumorphic"]) [data-star-tag][data-shape="rect"] {
  border-radius: var(--star-radius-sm);
}

:where([data-star-surface="neumorphic"]) [data-star-table] {
  border-collapse: separate;
  border-spacing: 0;
}

:where([data-star-surface="neumorphic"]) [data-star-table] th {
  border: 0;
  background-color: var(--star-bg);
  color: var(--star-fg-2);
  font-weight: 600;
}

:where([data-star-surface="neumorphic"]) [data-star-table] td {
  border: 0;
  border-top: 1px solid color-mix(in srgb, var(--star-fg) 7%, transparent);
}

:where([data-star-surface="neumorphic"]) [data-star-table] tbody tr:hover {
  background-color: color-mix(in srgb, var(--star-primary) 4%, transparent);
}

:where([data-star-surface="neumorphic"]) [data-star-tabs-list] {
  border: 0;
  border-radius: var(--star-radius-md);
  background-color: var(--star-bg);
  box-shadow:
    inset 3px 3px 7px var(--star-neu-dark),
    inset -3px -3px 7px var(--star-neu-light);
}

:where([data-star-surface="neumorphic"]) [data-star-tabs-indicator] {
  border-radius: var(--star-radius-sm);
  box-shadow: 2px 2px 5px var(--star-neu-dark), -2px -2px 5px var(--star-neu-light);
}

:where([data-star-surface="neumorphic"]) [data-star-accordion] [data-state] {
  border-bottom: 0;
  box-shadow: inset 0 -1px 0 color-mix(in srgb, var(--star-fg) 5%, transparent);
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="neumorphic"]) [data-star-card],
  :where([data-star-surface="neumorphic"]) [data-star-button] {
    transition: none;
  }

  :where([data-star-surface="neumorphic"]) [data-star-card]:hover,
  :where([data-star-surface="neumorphic"]) [data-star-button]:hover {
    translate: none;
  }
}
`,
});

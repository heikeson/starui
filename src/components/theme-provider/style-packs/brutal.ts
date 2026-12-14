import { defineStylePack } from "../style-pack";
import { BRUTAL_MATERIAL_ICONS } from "./icons/brutal";

const brutalRadius = { xs: 0, sm: 0, md: 0, lg: 0, full: 0 } as const;
const brutalFonts = {
  sans: '"Inter", "Helvetica Neue", Arial, ui-sans-serif, system-ui, sans-serif',
  mono: 'ui-monospace, "SFMono-Regular", "Cascadia Code", Menlo, Consolas, monospace',
} as const;

/** 新野兽派：黑框、硬阴影、直角与物理按压。 */
export const brutalStylePack = defineStylePack({
  id: "brutal",
  iconStyle: "brutal",
  icons: BRUTAL_MATERIAL_ICONS,
  label: "新野兽派",
  labelEn: "Neo Brutalist",
  description: "2px 墨框、硬阴影、酸柠绿 hover 与按压归零",
  descriptionEn: "2px ink borders, hard shadows, acid-lime hover and zero press offset",
  builtin: true,
  tone: "both",
  transition: { effect: "none" },
  design: {
    colors: {
      bg: "#ffffff",
      surface: "#ffffff",
      "surface-2": "#f4f4f4",
      "surface-3": "#ececec",
      border: "#000000",
      "border-strong": "#000000",
      fg: "#000000",
      "fg-2": "#1c1c1c",
      "fg-3": "#5e5e5e",
      primary: "#000000",
      "primary-hover": "#000000",
      "primary-fg": "#ffffff",
      "primary-soft": "#f4f4f4",
      ring: "#ff006e",
      danger: "#ff006e",
      "danger-hover": "#e0005f",
      "danger-fg": "#ffffff",
      "danger-ring": "#ff006e",
      "danger-soft": "#ffe3ef",
      success: "#007f9e",
      "success-soft": "#d9f7ff",
      warning: "#b86a00",
      "warning-soft": "#ffecd9",
      info: "#007f9e",
      "info-soft": "#d9f7ff",
      "info-ring": "#00d9ff",
      "success-hover": "#006a84",
      "success-fg": "#000000",
      "success-ring": "transparent",
      "warning-hover": "#9e5b00",
      "warning-fg": "#000000",
      "warning-ring": "transparent",
      "info-hover": "#006a84",
      "info-fg": "#000000",
      overlay: "rgb(0 0 0 / 0.58)",
      selection: "color-mix(in srgb, #ccff00 55%, transparent)",
      "scrollbar-thumb": "#000000",
      "scrollbar-thumb-hover": "#ff006e",
      "scrollbar-track": "#ffffff",
    },
    radius: brutalRadius,
    fonts: brutalFonts,
    shadows: {
      raise: "2px 2px 0 #000000",
      card: "8px 8px 0 #000000",
      pop: "10px 10px 0 #000000",
      float: "12px 12px 0 #000000",
    },
    motion: {
      duration: 150,
      "duration-fast": 150,
      "duration-slow": 200,
    },
    vars: {
      "brutal-pink": "#ff006e",
      "brutal-lime": "#ccff00",
      "brutal-cyan": "#00d9ff",
      "brutal-orange": "#ff9500",
      "brutal-slab": "#f4f4f4",
    },
  },
  darkDesign: {
    colors: {
      bg: "#0a0a0a",
      surface: "#111111",
      "surface-2": "#1a1a1a",
      "surface-3": "#242424",
      border: "#ffffff",
      "border-strong": "#ffffff",
      fg: "#ffffff",
      "fg-2": "#e6e6e6",
      "fg-3": "#a8a8a8",
      primary: "#ffffff",
      "primary-hover": "#ffffff",
      "primary-fg": "#000000",
      "primary-soft": "#1a1a1a",
      ring: "#ccff00",
      danger: "#ff006e",
      "danger-hover": "#ff3d8f",
      "danger-fg": "#ffffff",
      "danger-ring": "#ff006e",
      "danger-soft": "#3a0a22",
      success: "#00d9ff",
      "success-soft": "#0a2a33",
      warning: "#ff9500",
      "warning-soft": "#33200a",
      info: "#00d9ff",
      "info-soft": "#0a2a33",
      "info-ring": "#00d9ff",
      "success-hover": "#2ee0ff",
      "success-fg": "#000000",
      "success-ring": "transparent",
      "warning-hover": "#ffa11e",
      "warning-fg": "#000000",
      "warning-ring": "transparent",
      "info-hover": "#2ee0ff",
      "info-fg": "#000000",
      overlay: "rgb(0 0 0 / 0.72)",
      selection: "color-mix(in srgb, #ccff00 44%, transparent)",
      "scrollbar-thumb": "#ffffff",
      "scrollbar-thumb-hover": "#ccff00",
      "scrollbar-track": "#111111",
    },
    radius: brutalRadius,
    fonts: brutalFonts,
    shadows: {
      raise: "2px 2px 0 #ffffff",
      card: "8px 8px 0 #ffffff",
      pop: "10px 10px 0 #ffffff",
      float: "12px 12px 0 #ffffff",
    },
    motion: {
      duration: 150,
      "duration-fast": 150,
      "duration-slow": 200,
    },
    vars: {
      "brutal-pink": "#ff006e",
      "brutal-lime": "#ccff00",
      "brutal-cyan": "#00d9ff",
      "brutal-orange": "#ff9500",
      "brutal-slab": "#1a1a1a",
    },
  },
  css: `
:where([data-star-surface="brutal"]) {
  background-color: var(--star-bg);
  background-image: none;
}

:where([data-star-surface="brutal"]) ::selection {
  background: var(--star-selection);
}

:where([data-star-surface="brutal"]) [data-star-card],
[data-star-card][data-star-surface="brutal"] {
  border: 2px solid var(--star-border);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: var(--star-shadow-card);
  transition:
    translate 150ms var(--star-ease-out),
    box-shadow 150ms var(--star-ease-out),
    border-color 150ms var(--star-ease-out);
}

:where([data-star-surface="brutal"]) [data-star-card]:hover,
[data-star-card][data-star-surface="brutal"]:hover {
  translate: -4px -4px;
  border-color: var(--star-border);
  box-shadow: 10px 10px 0 var(--star-brutal-pink);
}

:where([data-star-surface="brutal"]) [data-star-card-title] {
  font-weight: 900;
  letter-spacing: -0.02em;
}

:where([data-star-surface="brutal"]) [data-star-popover],
:where([data-star-surface="brutal"]) [data-star-dialog-panel],
:where([data-star-surface="brutal"]) [data-star-picker-panel],
:where([data-star-surface="brutal"]) [data-star-context-menu],
:where([data-star-surface="brutal"]) [data-star-toast],
:where([data-star-surface="brutal"]) [data-star-accordion][data-variant="bordered"],
:where([data-star-surface="brutal"]) [data-star-table-scroll],
:where([data-star-surface="brutal"]) [data-star-calendar] {
  border: 2px solid var(--star-border);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: var(--star-shadow-pop);
}

:where([data-star-surface="brutal"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  border-width: 2px;
  border-color: var(--star-border);
  border-radius: 0;
  box-shadow: 4px 4px 0 var(--star-border);
  font-family: var(--star-font-mono);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition:
    translate 150ms var(--star-ease-out),
    box-shadow 150ms var(--star-ease-out),
    background-color 150ms var(--star-ease-out),
    color 150ms var(--star-ease-out);
}

:where([data-star-surface="brutal"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  background-color: var(--star-brutal-lime);
  color: #000000;
  translate: -4px -4px;
  box-shadow: 10px 10px 0 var(--star-border);
}

:where([data-star-surface="brutal"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  translate: 6px 6px;
  box-shadow: none;
}

:where([data-star-surface="brutal"]) [data-star-button][data-type="danger"],
:where([data-star-surface="brutal"]) [data-star-button][data-danger="true"] {
  background-color: var(--star-danger);
  color: var(--star-danger-fg);
}

:where([data-star-surface="brutal"]) [data-star-button][data-type="danger"]:hover,
:where([data-star-surface="brutal"]) [data-star-button][data-danger="true"]:hover {
  background-color: var(--star-brutal-pink);
  color: #ffffff;
}

:where([data-star-surface="brutal"]) [data-star-input],
:where([data-star-surface="brutal"]) [data-star-select] [role="combobox"] {
  border-width: 2px;
  border-color: var(--star-border);
  border-radius: 0;
  background-color: var(--star-surface);
  box-shadow: none;
  font-family: var(--star-font-mono);
  transition: box-shadow 150ms var(--star-ease-out);
}

:where([data-star-surface="brutal"]) [data-star-input]:focus,
:where([data-star-surface="brutal"]) [data-star-input]:focus-within,
:where([data-star-surface="brutal"]) [data-star-select] [role="combobox"]:focus-visible {
  border-color: var(--star-border);
  outline: none;
  box-shadow: 4px 4px 0 var(--star-border);
}

:where([data-star-surface="brutal"]) [data-star-tag],
:where([data-star-surface="brutal"]) [data-star-badge] {
  border: 2px solid var(--star-border);
  border-radius: 0;
  font-family: var(--star-font-mono);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

:where([data-star-surface="brutal"]) [data-star-table] {
  border-collapse: collapse;
}

:where([data-star-surface="brutal"]) [data-star-table] th {
  border-bottom: 2px solid var(--star-border);
  font-family: var(--star-font-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

:where([data-star-surface="brutal"]) [data-star-table] td {
  border-bottom: 2px solid var(--star-border);
}

:where([data-star-surface="brutal"]) [data-star-table] tbody tr:hover {
  background-color: var(--star-brutal-lime);
  color: #000000;
}

:where([data-star-surface="brutal"]) [data-star-tabs-indicator] {
  border-radius: 0;
  background-color: var(--star-brutal-lime);
}

:where([data-star-surface="brutal"]) [data-star-accordion] [data-state] {
  border-bottom: 2px solid var(--star-border);
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="brutal"]) [data-star-card],
  :where([data-star-surface="brutal"]) [data-star-button] {
    transition: none;
  }

  :where([data-star-surface="brutal"]) [data-star-card]:hover,
  :where([data-star-surface="brutal"]) [data-star-button]:hover,
  :where([data-star-surface="brutal"]) [data-star-button]:active {
    translate: none;
  }
}

/* 硬边语言不做连续描线与弹性过冲：勾直接出现，星星直接落位 */
:where([data-star-surface="brutal"]) [data-star-check-mark] {
  animation: none !important;
  stroke-dashoffset: 0;
}

:where([data-star-surface="brutal"]) [data-star-rate-item][data-pop="true"] {
  animation: none !important;
}
`,
});

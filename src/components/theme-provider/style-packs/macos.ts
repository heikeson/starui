import { defineStylePack } from "../style-pack";
import { MACOS_MATERIAL_ICONS } from "./icons/macos";

const macosDesign = {
  colors: {
    bg: "#1C1C1E",
    surface: "#2C2C2E",
    "surface-2": "#3A3A3C",
    "surface-3": "#3A3A3C",
    border: "rgb(255 255 255 / 0.10)",
    "border-strong": "rgb(255 255 255 / 0.16)",
    fg: "#F2F2F7",
    "fg-2": "#B8B8BE",
    "fg-3": "#A8A8AE",
    primary: "#0A84FF",
    "primary-hover": "#3395FF",
    "primary-fg": "#FFFFFF",
    "primary-soft": "rgb(10 132 255 / 0.18)",
    ring: "rgb(10 132 255 / 0.55)",
    danger: "#FF453A",
    "danger-hover": "#FF6961",
    "danger-fg": "#FFFFFF",
    "danger-ring": "rgb(255 69 58 / 0.5)",
    "danger-soft": "rgb(255 69 58 / 0.18)",
    success: "#30D158",
    "success-soft": "rgb(48 209 88 / 0.18)",
    warning: "#FF9F0A",
    "warning-soft": "rgb(255 159 10 / 0.18)",
    info: "#64D2FF",
    "info-soft": "rgb(100 210 255 / 0.16)",
    "info-ring": "rgb(100 210 255 / 0.45)",
    "success-hover": "#60dc7e",
    "success-fg": "#16181d",
    "success-ring": "rgb(48 209 88 / 0.5)",
    "warning-hover": "#ffb43e",
    "warning-fg": "#16181d",
    "warning-ring": "rgb(255 159 10 / 0.5)",
    "info-hover": "#89ddff",
    "info-fg": "#16181d",
    overlay: "rgb(0 0 0 / 0.62)",
    selection: "rgb(10 132 255 / 0.35)",
    "scrollbar-thumb": "rgb(255 255 255 / 0.24)",
    "scrollbar-thumb-hover": "rgb(255 255 255 / 0.38)",
    "scrollbar-track": "transparent",
  },
  radius: { xs: 4, sm: 6, md: 8, lg: 10, full: 999 },
  fonts: {
    sans: '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI", ui-sans-serif, system-ui, sans-serif',
    mono: '"SF Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
  },
  shadows: {
    raise: "inset 0 1px 0 rgb(255 255 255 / 0.04), 0 1px 3px rgb(0 0 0 / 0.22)",
    card: "inset 0 1px 0 rgb(255 255 255 / 0.05), 0 8px 24px rgb(0 0 0 / 0.28)",
    pop: "0 12px 32px rgb(0 0 0 / 0.55)",
    float: "inset 0 1px 0 rgb(255 255 255 / 0.08), 0 20px 48px rgb(0 0 0 / 0.5)",
  },
  motion: {
    "duration-instant": 200,
    "duration-fast": 200,
    duration: 200,
    "duration-slow": 200,
    "ease-out": "ease-out",
  },
  vars: {
    "macos-deepest": "#1C1C1E",
    "macos-mid": "#2C2C2E",
    "macos-light": "#3A3A3C",
    "macos-vibrancy": "rgb(28 28 30 / 0.8)",
    "macos-hairline": "rgb(255 255 255 / 0.10)",
    "macos-serif": '"New York", Georgia, "Times New Roman", serif',
    "macos-panel-radius": "14px",
    "macos-control-radius": "6px",
    "macos-transition": "200ms ease-out",
    "content-width": "80rem",
    "section-gap": "3rem",
    "card-padding": "1rem",
    "element-gap": "0.5rem",
    "shell-sidebar": "15rem",
    density: "compact",
  },
} as const;

/** macOS 毛玻璃：三层深灰、80% vibrancy、1px 白色细线与只变色的系统动效。 */
export const macosStylePack = defineStylePack({
  id: "macos",
  iconStyle: "macos",
  icons: MACOS_MATERIAL_ICONS,
  label: "macOS 毛玻璃",
  labelEn: "macOS Frosted",
  description: "三层深灰、系统蓝绿橙红、衬线标题与 200ms 变色",
  descriptionEn: "Three deep-gray layers, system blue/green/orange/red, serif titles and 200ms color transitions",
  builtin: true,
  tone: "dark",
  transition: { effect: "crossfade", duration: 200 },
  design: macosDesign,
  css: `
:where([data-star-surface="macos"]) {
  color-scheme: dark;
  background-color: var(--star-bg);
  background-image: radial-gradient(
    1200px 600px at 50% -20%,
    rgb(255 255 255 / 0.045),
    transparent 60%
  );
}

:where([data-star-surface="macos"]) ::selection {
  background: var(--star-selection);
}

/* 窗口内容层：中灰、10px 圆角、1px 白色 8% 描边 */
:where([data-star-surface="macos"]) [data-star-card],
[data-star-card][data-star-surface="macos"] {
  --star-card-pad: 1rem;
  min-width: 0;
  transform: none !important;
  border: 1px solid var(--star-border);
  border-radius: var(--star-radius-lg);
  background-color: var(--star-surface);
  box-shadow: var(--star-shadow-card);
  transition:
    background-color var(--star-duration) ease-out,
    border-color var(--star-duration) ease-out;
}

:where([data-star-surface="macos"]) [data-star-card]:hover,
[data-star-card][data-star-surface="macos"]:hover {
  border-color: var(--star-border-strong);
  background-color: color-mix(in srgb, var(--star-surface) 94%, white);
}

:where([data-star-surface="macos"]) [data-star-card-header] {
  border-bottom: 1px solid var(--star-border);
  padding-bottom: 0.75rem;
}

:where([data-star-surface="macos"]) [data-star-card-title] {
  overflow-wrap: anywhere;
  font-family: var(--star-macos-serif);
  font-size: clamp(1.125rem, 1rem + 0.5vw, 1.375rem);
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: -0.01em;
}

:where([data-star-surface="macos"]) [data-star-page-header-title] {
  font-family: var(--star-macos-serif);
  font-weight: 400;
  letter-spacing: -0.01em;
}

:where([data-star-surface="macos"]) [data-star-card-content] {
  color: var(--star-fg-2);
  font-size: 0.9375rem;
  line-height: 1.5;
}

:where([data-star-surface="macos"]) [data-star-card-footer] {
  border-top: 1px solid var(--star-border);
  padding-top: 0.75rem;
  color: var(--star-fg-3);
  font-size: 0.8125rem;
}

/* 系统按钮：6px 圆角、13px/500、只做颜色变化 */
:where([data-star-surface="macos"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  min-height: 32px;
  transform: none !important;
  border: 1px solid var(--star-border);
  border-radius: var(--star-macos-control-radius);
  background-color: rgb(255 255 255 / 0.08);
  color: var(--star-fg);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.06);
  font-size: 0.8125rem;
  font-weight: 500;
  transition:
    background-color var(--star-duration) ease-out,
    border-color var(--star-duration) ease-out,
    color var(--star-duration) ease-out;
}

:where([data-star-surface="macos"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):hover {
  border-color: var(--star-border-strong);
  background-color: rgb(255 255 255 / 0.12);
}

:where([data-star-surface="macos"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]):active {
  background-color: rgb(255 255 255 / 0.06);
}

:where([data-star-surface="macos"]) [data-star-button][data-type="primary"] {
  border-color: transparent;
  background-color: var(--star-primary);
  color: var(--star-primary-fg);
  box-shadow: none;
}

/* 配色槽位：带 data-color 的按钮按槽位取包内状态色；通用规则优先级更高，这里补一条同级规则 */
:where([data-star-surface="macos"])
  [data-star-button][data-type="primary"][data-color] {
  border-color: transparent;
  background-color: var(--star-btn-bg, var(--star-primary));
  color: var(--star-btn-fg, var(--star-primary-fg));
  box-shadow: none;
}

:where([data-star-surface="macos"])
  [data-star-button][data-type="primary"][data-color]:hover {
  background-color: var(--star-btn-hover, var(--star-primary-hover));
}

/* 危险操作：系统红填充、白字；加 not 链压过通用半透明底规则，避免和主色按钮同色 */
:where([data-star-surface="macos"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"],
:where([data-star-surface="macos"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"] {
  border-color: transparent;
  background-color: var(--star-danger);
  color: var(--star-danger-fg);
  box-shadow: none;
}

:where([data-star-surface="macos"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-danger="true"]:hover,
:where([data-star-surface="macos"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"])[data-type="danger"]:hover {
  background-color: var(--star-danger-hover);
}

:where([data-star-surface="macos"]) [data-star-button][data-type="primary"]:hover {
  border-color: transparent;
  background-color: color-mix(in srgb, var(--star-primary) 92%, white);
}

:where([data-star-surface="macos"]) [data-star-button][data-type="primary"]:active {
  background-color: color-mix(in srgb, var(--star-primary) 90%, black);
}

:where([data-star-surface="macos"]) [data-star-button][data-type="danger"],
:where([data-star-surface="macos"]) [data-star-button][data-danger="true"] {
  border-color: transparent;
  background-color: var(--star-danger);
  color: var(--star-danger-fg);
  box-shadow: none;
}

:where([data-star-surface="macos"]) [data-star-button][data-type="danger"]:hover,
:where([data-star-surface="macos"]) [data-star-button][data-danger="true"]:hover {
  background-color: color-mix(in srgb, var(--star-danger) 92%, white);
}

:where([data-star-surface="macos"]) [data-star-button][data-type="danger"]:active,
:where([data-star-surface="macos"]) [data-star-button][data-danger="true"]:active {
  background-color: color-mix(in srgb, var(--star-danger) 90%, black);
}

:where([data-star-surface="macos"]) [data-star-button][data-type="dashed"] {
  background-color: transparent;
  border-style: dashed;
}

:where([data-star-surface="macos"]) [data-star-button][data-type="text"] {
  transform: none !important;
  color: var(--star-fg-2);
  transition:
    background-color var(--star-duration) ease-out,
    color var(--star-duration) ease-out;
}

:where([data-star-surface="macos"]) [data-star-button][data-type="text"]:hover {
  background-color: rgb(255 255 255 / 0.08);
  color: var(--star-fg);
}

:where([data-star-surface="macos"]) [data-star-button][data-type="link"] {
  transform: none !important;
  color: var(--star-primary);
}

:where([data-star-surface="macos"]) [data-star-button]:disabled,
:where([data-star-surface="macos"]) [data-star-button][aria-disabled="true"] {
  border-color: transparent;
  background-color: rgb(255 255 255 / 0.12);
  color: rgb(255 255 255 / 0.4);
  opacity: 1;
  box-shadow: none;
}

/* 输入与选择器：白色 6% 底、1px 细线、系统蓝焦点环 */
:where([data-star-surface="macos"]) [data-star-input],
:where([data-star-surface="macos"]) [data-star-select] [role="combobox"] {
  min-height: 32px;
  border: 1px solid var(--star-border);
  border-radius: var(--star-macos-control-radius);
  background-color: rgb(255 255 255 / 0.06);
  color: var(--star-fg);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.04);
  font-size: 0.8125rem;
  transition:
    background-color var(--star-duration) ease-out,
    border-color var(--star-duration) ease-out;
}

:where([data-star-surface="macos"]) [data-star-input]::placeholder {
  color: var(--star-fg-3);
  opacity: 1;
}

:where([data-star-surface="macos"]) [data-star-input]:focus,
:where([data-star-surface="macos"]) [data-star-input]:focus-within,
:where([data-star-surface="macos"])
  [data-star-select]
  [role="combobox"]:focus-visible {
  outline: none;
  border-color: var(--star-primary);
  background-color: rgb(255 255 255 / 0.08);
  box-shadow: 0 0 0 3px rgb(10 132 255 / 0.32);
}

:where([data-star-surface="macos"]) [data-star-input][data-status="error"],
:where([data-star-surface="macos"])
  [data-star-select]
  [role="combobox"][data-status="error"] {
  border-color: var(--star-danger);
}

:where([data-star-surface="macos"]) [data-star-input][data-status="warning"],
:where([data-star-surface="macos"])
  [data-star-select]
  [role="combobox"][data-status="warning"] {
  border-color: var(--star-warning);
}

:where([data-star-surface="macos"]) [data-star-input][data-status="success"],
:where([data-star-surface="macos"])
  [data-star-select]
  [role="combobox"][data-status="success"] {
  border-color: var(--star-success);
}

/* 标签与徽标：胶囊、11px/500、白色低透明底；命名色保持系统语义 */
:where([data-star-surface="macos"]) [data-star-tag],
:where([data-star-surface="macos"]) [data-star-badge] {
  translate: none !important;
  border-width: 1px;
  border-color: var(--star-border);
  border-radius: var(--star-radius-full);
  background-color: rgb(255 255 255 / 0.08);
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.02em;
}

:where([data-star-surface="macos"]) [data-star-tag][data-shape="rect"] {
  border-radius: var(--star-radius-xs);
}

:where([data-star-surface="macos"]) [data-star-tag][data-color="primary"] {
  border-color: rgb(10 132 255 / 0.28);
  background-color: rgb(10 132 255 / 0.18);
  color: #7AB8FF;
}

:where([data-star-surface="macos"]) [data-star-tag][data-color="success"] {
  border-color: rgb(48 209 88 / 0.28);
  background-color: rgb(48 209 88 / 0.16);
  color: #6EE7A0;
}

:where([data-star-surface="macos"]) [data-star-tag][data-color="warning"],
:where([data-star-surface="macos"]) [data-star-tag][data-color="amber"] {
  border-color: rgb(255 159 10 / 0.28);
  background-color: rgb(255 159 10 / 0.16);
  color: #FFC46B;
}

:where([data-star-surface="macos"]) [data-star-tag][data-color="danger"] {
  border-color: rgb(255 69 58 / 0.3);
  background-color: rgb(255 69 58 / 0.18);
  color: #FF8A80;
}

:where([data-star-surface="macos"]) [data-star-tag][data-color="info"] {
  border-color: rgb(100 210 255 / 0.3);
  background-color: rgb(100 210 255 / 0.16);
  color: #7AD7FF;
}

/* 表格：中灰底、44px 行高、1px 白色 8% 分隔线 */
:where([data-star-surface="macos"]) [data-star-table] {
  min-width: 0;
  color: var(--star-fg-2);
  font-size: 0.8125rem;
}

:where([data-star-surface="macos"]) [data-star-table-scroll] {
  min-width: 0;
  border: 1px solid var(--star-border);
  border-radius: var(--star-radius-lg);
  background-color: var(--star-surface);
  box-shadow: var(--star-shadow-card);
}

:where([data-star-surface="macos"]) [data-star-table] th {
  border-bottom: 1px solid var(--star-border);
  background-color: var(--star-surface-2);
  color: var(--star-fg-3);
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

:where([data-star-surface="macos"]) [data-star-table] td {
  border-bottom: 1px solid var(--star-border);
  padding-block: 0.625rem;
}

:where([data-star-surface="macos"]) [data-star-table] tbody tr {
  height: 44px;
  transition: background-color var(--star-duration) ease-out;
}

:where([data-star-surface="macos"]) [data-star-table] tbody tr:hover {
  background-color: rgb(255 255 255 / 0.06);
}

:where([data-star-surface="macos"]) [data-star-table] tbody tr[data-state="selected"] {
  background-color: rgb(10 132 255 / 0.18);
}

/* 浮层：80% 不透明深灰 + 40px 模糊，14px 圆角与 1px 白色细线 */
:where([data-star-surface="macos"]) [data-star-popover] {
  border: 0;
  background: transparent;
  box-shadow: none;
}

:where([data-star-surface="macos"]) [data-star-popover-body],
:where([data-star-surface="macos"]) [data-star-dialog-panel],
:where([data-star-surface="macos"]) [data-star-picker-panel],
:where([data-star-surface="macos"]) [data-star-toast],
:where([data-star-surface="macos"]) [data-star-context-menu] {
  border: 1px solid var(--star-border);
  border-radius: var(--star-macos-panel-radius);
  background-color: var(--star-macos-vibrancy);
  color: var(--star-fg);
  box-shadow: var(--star-shadow-float);
  -webkit-backdrop-filter: blur(40px) saturate(1.4);
  backdrop-filter: blur(40px) saturate(1.4);
}

:where([data-star-surface="macos"]) [data-star-popover-arrow] {
  background-color: var(--star-macos-vibrancy);
  border-color: var(--star-border);
}

:where([data-star-surface="macos"]) [data-star-dialog-header],
:where([data-star-surface="macos"]) [data-star-dialog-footer] {
  border-color: var(--star-border);
}

:where([data-star-surface="macos"]) [data-star-dialog-header] h2 {
  font-family: var(--star-macos-serif);
  font-size: 1.0625rem;
  font-weight: 400;
  letter-spacing: -0.01em;
}

:where([data-star-surface="macos"]) [data-star-context-menu] [role="menuitem"] {
  min-height: 44px;
  border-radius: var(--star-macos-control-radius);
  transition:
    background-color var(--star-duration) ease-out,
    color var(--star-duration) ease-out;
}

:where([data-star-surface="macos"]) [data-star-context-menu] [role="menuitem"]:hover,
:where([data-star-surface="macos"]) [data-star-context-menu] [role="menuitem"]:focus {
  background-color: rgb(255 255 255 / 0.08);
}

:where([data-star-surface="macos"]) [data-star-context-menu] [role="menuitem"][data-danger="true"] {
  color: var(--star-danger);
}

:where([data-star-surface="macos"]) [data-star-context-menu] [role="separator"] {
  background-color: var(--star-border);
}

/* 折叠面板：80% 深灰外壳、1px 细线、44px 触发器 */
:where([data-star-surface="macos"]) [data-star-accordion][data-variant="bordered"] {
  overflow: hidden;
  border: 1px solid var(--star-border);
  border-radius: var(--star-radius-lg);
  background-color: var(--star-macos-vibrancy);
  box-shadow: var(--star-shadow-card);
  -webkit-backdrop-filter: blur(40px) saturate(1.4);
  backdrop-filter: blur(40px) saturate(1.4);
}

:where([data-star-surface="macos"]) [data-star-accordion-item],
:where([data-star-surface="macos"]) [data-star-accordion] > [data-state] {
  border-bottom: 1px solid var(--star-border);
}

:where([data-star-surface="macos"]) [data-star-accordion-trigger],
:where([data-star-surface="macos"]) [data-star-accordion] > [data-state] > button {
  min-height: 44px;
  padding-inline: 0.75rem;
  color: var(--star-fg);
  font-size: 0.8125rem;
  font-weight: 500;
  transition:
    background-color var(--star-duration) ease-out,
    color var(--star-duration) ease-out;
}

:where([data-star-surface="macos"]) [data-star-accordion-trigger]:hover,
:where([data-star-surface="macos"]) [data-star-accordion] > [data-state] > button:hover {
  background-color: rgb(255 255 255 / 0.06);
  color: var(--star-fg);
}

:where([data-star-surface="macos"]) [data-star-accordion-content] {
  color: var(--star-fg-2);
  font-size: 0.8125rem;
  line-height: 1.5;
}

:where([data-star-surface="macos"]) [data-star-accordion-content] [data-star-motion] {
  translate: none !important;
}

/* 标签页：白色 6% 轨道、28px 高、选中段只换色，不滑动 */
:where([data-star-surface="macos"]) [data-star-tabs-list] {
  border: 0;
  border-radius: var(--star-radius-md);
  background-color: rgb(255 255 255 / 0.06);
  padding: 2px;
}

:where([data-star-surface="macos"]) [data-star-tabs-list] [role="tab"] {
  min-height: 28px;
  border-radius: var(--star-macos-control-radius);
  color: var(--star-fg-3);
  font-size: 0.6875rem;
  font-weight: 500;
  transition:
    background-color var(--star-duration) ease-out,
    color var(--star-duration) ease-out;
}

:where([data-star-surface="macos"])
  [data-star-tabs][data-variant="segmented"]
  [data-star-tabs-list]
  [role="tab"] {
  height: 28px;
  min-height: 28px;
}

:where([data-star-surface="macos"]) [data-star-tabs-list] [role="tab"]:hover {
  color: var(--star-fg-2);
}

:where([data-star-surface="macos"]) [data-star-tabs-list] [role="tab"][aria-selected="true"] {
  background-color: var(--star-surface-2);
  color: var(--star-fg);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.06);
}

:where([data-star-surface="macos"]) [data-star-tabs-indicator] {
  display: none;
}

:where([data-star-surface="macos"]) [data-star-tabs][data-variant="line"] [data-star-tabs-list] {
  border-bottom: 1px solid var(--star-border);
  border-radius: 0;
  background-color: transparent;
  padding: 0;
}

:where([data-star-surface="macos"])
  [data-star-tabs][data-variant="line"]
  [data-star-tabs-list]
  [role="tab"] {
  border-radius: 0;
  background-color: transparent;
  box-shadow: none;
}

:where([data-star-surface="macos"])
  [data-star-tabs][data-variant="line"]
  [data-star-tabs-list]
  [role="tab"][aria-selected="true"] {
  border-bottom: 1px solid var(--star-primary);
  color: var(--star-fg);
}

/* 滚动条：白色 24%，悬停 38% */
@supports not selector(::-webkit-scrollbar) {
  :where([data-star-surface="macos"]) [data-star-scroll] {
    scrollbar-width: thin;
    scrollbar-color: var(--star-scrollbar-thumb) var(--star-scrollbar-track);
  }
}

:where([data-star-surface="macos"]) [data-star-scroll]::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

:where([data-star-surface="macos"]) [data-star-scroll]::-webkit-scrollbar-track {
  background: var(--star-scrollbar-track);
}

:where([data-star-surface="macos"]) [data-star-scroll]::-webkit-scrollbar-thumb {
  border: 2px solid transparent;
  border-radius: 999px;
  background-color: var(--star-scrollbar-thumb);
  background-clip: padding-box;
}

:where([data-star-surface="macos"]) [data-star-scroll]::-webkit-scrollbar-thumb:hover {
  background-color: var(--star-scrollbar-thumb-hover);
  background-clip: padding-box;
}

/* 装饰：只保留桌面系统里合理的细网格、状态点、焦点圈与受光点 */
:where([data-star-surface="macos"]) [data-star-ornament] {
  color: rgb(255 255 255 / 0.16);
  opacity: 0.55;
  filter: none;
}

:where([data-star-surface="macos"]) [data-star-ornament-svg] {
  color: inherit;
}

:where([data-star-surface="macos"]) [data-star-ornament][data-kind="grid"] {
  color: rgb(255 255 255 / 0.08);
  opacity: 0.5;
}

:where([data-star-surface="macos"]) [data-star-ornament][data-kind="dots"] {
  color: rgb(255 255 255 / 0.16);
  opacity: 0.45;
}

:where([data-star-surface="macos"]) [data-star-ornament][data-kind="circle"] {
  color: var(--star-primary);
  opacity: 0.32;
}

:where([data-star-surface="macos"]) [data-star-ornament][data-kind="pin"] {
  color: var(--star-success);
  opacity: 0.8;
}

:where([data-star-surface="macos"]) [data-star-ornament][data-kind="glint"] {
  color: rgb(255 255 255 / 0.28);
  opacity: 0.6;
}

:where([data-star-surface="macos"]) [data-star-ornament][data-kind="halftone"] {
  color: rgb(255 255 255 / 0.12);
  opacity: 0.4;
}

:where([data-star-surface="macos"]) [data-star-ornament][data-kind="tape"],
:where([data-star-surface="macos"]) [data-star-ornament][data-kind="staple"],
:where([data-star-surface="macos"]) [data-star-ornament][data-kind="scribble"],
:where([data-star-surface="macos"]) [data-star-ornament][data-kind="burst"],
:where([data-star-surface="macos"]) [data-star-ornament][data-kind="speed"],
:where([data-star-surface="macos"]) [data-star-ornament][data-kind="sparkle"],
:where([data-star-surface="macos"]) [data-star-ornament][data-kind="blob"],
:where([data-star-surface="macos"]) [data-star-ornament][data-kind="stamp"],
:where([data-star-surface="macos"]) [data-star-ornament][data-kind="torn"] {
  display: none;
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  :where([data-star-surface="macos"]) [data-star-popover-body],
  :where([data-star-surface="macos"]) [data-star-dialog-panel],
  :where([data-star-surface="macos"]) [data-star-picker-panel],
  :where([data-star-surface="macos"]) [data-star-toast],
  :where([data-star-surface="macos"]) [data-star-context-menu],
  :where([data-star-surface="macos"]) [data-star-accordion][data-variant="bordered"] {
    background-color: var(--star-surface-2);
  }
}

@media (max-width: 640px) {
  :where([data-star-surface="macos"])
    [data-star-button]:not([data-type="text"]):not([data-type="link"]),
  :where([data-star-surface="macos"]) [data-star-input],
  :where([data-star-surface="macos"]) [data-star-select] [role="combobox"] {
    min-height: 44px;
  }
}

@media (max-width: 360px) {
  :where([data-star-surface="macos"]) [data-star-popover-body],
  :where([data-star-surface="macos"]) [data-star-dialog-panel],
  :where([data-star-surface="macos"]) [data-star-picker-panel],
  :where([data-star-surface="macos"]) [data-star-toast],
  :where([data-star-surface="macos"]) [data-star-context-menu] {
    max-width: calc(100vw - 1rem);
  }

  :where([data-star-surface="macos"]) [data-star-button] {
    padding-inline: 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  :where([data-star-surface="macos"]) *,
  :where([data-star-surface="macos"]) *::before,
  :where([data-star-surface="macos"]) *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`,
});

import { defineCodeStylePack } from "./code-style-pack";

/** 默认代码样式包 id */
export const DEFAULT_CODE_STYLE = "midnight";

/** 午夜墨绿：默认深色代码面板 */
export const midnightCodeStyle = defineCodeStylePack({
  id: "midnight",
  label: "午夜墨绿",
  description: "默认深色面板，低饱和墨绿语法色",
  tone: "dark",
  builtin: true,
  vars: {
    bg: "#171b1a",
    fg: "#e9efec",
    muted: "#8b9691",
    border: "#2b3330",
    keyword: "#7cc7bf",
    string: "#9acfac",
    comment: "#7f8d87",
    number: "#e0bb77",
    tag: "#de998a",
    highlight: "rgb(124 199 191 / 0.12)",
    "scrollbar-thumb": "color-mix(in oklab, #e9efec 26%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #e9efec 48%, transparent)",
    radius: "var(--star-radius-lg)",
    shadow: "var(--star-shadow-card)",
    font: "var(--star-font-mono)",
  },
});

/** 暖白纸张：适合文档与浅色页面 */
export const paperCodeStyle = defineCodeStylePack({
  id: "paper",
  label: "暖白纸张",
  description: "浅色纸面、墨绿关键字与柔和描边",
  tone: "light",
  builtin: true,
  vars: {
    bg: "#f8f7f3",
    fg: "#222824",
    muted: "#6c746e",
    border: "#d8ddd7",
    keyword: "#1f6f6b",
    string: "#2f6a4f",
    comment: "#8a928b",
    number: "#8a6320",
    tag: "#a8503f",
    highlight: "rgb(31 111 107 / 0.1)",
    "scrollbar-thumb": "color-mix(in oklab, #222824 24%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #222824 44%, transparent)",
    radius: "var(--star-radius-lg)",
    shadow: "var(--star-shadow-card)",
    font: "var(--star-font-mono)",
  },
});

/** 终端荧光：黑底高对比绿色终端 */
export const terminalCodeStyle = defineCodeStylePack({
  id: "terminal",
  label: "终端荧光",
  description: "黑底荧光绿、扫描线与等宽字",
  tone: "dark",
  builtin: true,
  vars: {
    bg: "#07110b",
    fg: "#c8f7d4",
    muted: "#5f8f6e",
    border: "#153b25",
    keyword: "#7cffb2",
    string: "#d4ff8a",
    comment: "#4f7a5d",
    number: "#ffd166",
    tag: "#ff8fa3",
    highlight: "rgb(124 255 178 / 0.1)",
    "scrollbar-thumb": "color-mix(in oklab, #7cffb2 30%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #7cffb2 58%, transparent)",
    radius: "var(--star-radius-md)",
    shadow: "var(--star-shadow-pop)",
    font: "var(--star-font-mono)",
  },
  css: `
[data-star-code-style="terminal"][data-star-code-style] {
  background-image: repeating-linear-gradient(
    180deg,
    color-mix(in oklab, var(--star-code-fg) 3%, transparent) 0 1px,
    transparent 1px 4px
  );
}

[data-star-code-style="terminal"][data-star-code-style] [data-star-code-toolbar] {
  border-bottom-color: color-mix(in oklab, var(--star-code-keyword) 24%, transparent);
}
`,
});

/** 手绘纸片：虚线墨框、纸张纹理与马克笔高亮 */
export const sketchCodeStyle = defineCodeStylePack({
  id: "sketch",
  label: "手绘纸片",
  description: "暖纸纹、虚线墨框与马克笔高亮",
  tone: "light",
  builtin: true,
  vars: {
    bg: "#f6ecd9",
    fg: "#33291f",
    muted: "#8a7459",
    border: "#c7ad86",
    keyword: "#cf3f27",
    string: "#3f7d5a",
    comment: "#8a7459",
    number: "#b07a16",
    tag: "#8a4b3b",
    highlight: "rgb(224 178 58 / 0.22)",
    "scrollbar-thumb": "color-mix(in oklab, #33291f 28%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #33291f 50%, transparent)",
    radius: "18px 13px 20px 12px / 13px 20px 11px 18px",
    shadow: "4px 4px 0 -1px color-mix(in oklab, #33291f 22%, transparent)",
    font: '"Segoe Print", "Bradley Hand", "Kaiti SC", "STKaiti", "KaiTi", "Comic Sans MS", cursive',
  },
  css: `
[data-star-code-style="sketch"][data-star-code-style] {
  border-style: dashed;
  border-width: 2px;
  background-image:
    repeating-linear-gradient(
      -1deg,
      transparent 0 6px,
      color-mix(in oklab, var(--star-code-fg) 2.6%, transparent) 6px 7px
    ),
    radial-gradient(
      circle at 1px 1px,
      color-mix(in oklab, var(--star-code-fg) 7%, transparent) 1px,
      transparent 0
    );
  background-size: 100% 7px, 9px 9px;
}

[data-star-code-style="sketch"][data-star-code-style] [data-star-code-toolbar] {
  border-bottom-style: dashed;
  border-bottom-color: color-mix(in oklab, var(--star-code-fg) 30%, transparent);
}

[data-star-code-style="sketch"][data-star-code-style] [data-star-code-copy] {
  border: 1px dashed color-mix(in oklab, var(--star-code-fg) 28%, transparent);
}
`,
});

/** GitHub 深色：接近 GitHub Dark 的中性灰蓝面板 */
export const githubDarkCodeStyle = defineCodeStylePack({
  id: "github-dark",
  label: "GitHub 深色",
  description: "中性灰蓝、清晰语法色，接近 GitHub 暗色阅读体验",
  tone: "dark",
  builtin: true,
  vars: {
    bg: "#0d1117",
    fg: "#e6edf3",
    muted: "#8b949e",
    border: "#30363d",
    keyword: "#ff7b72",
    string: "#a5d6ff",
    comment: "#8b949e",
    number: "#79c0ff",
    tag: "#7ee787",
    highlight: "rgb(56 139 253 / 0.14)",
    "scrollbar-thumb": "color-mix(in oklab, #e6edf3 24%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #e6edf3 46%, transparent)",
    radius: "var(--star-radius-md)",
    shadow: "var(--star-shadow-card)",
    font: "var(--star-font-mono)",
  },
});

/** GitHub 浅色：白底、蓝灰边框与 GitHub 语法色 */
export const githubLightCodeStyle = defineCodeStylePack({
  id: "github-light",
  label: "GitHub 浅色",
  description: "白底细边框，适合文档与浅色工作台",
  tone: "light",
  builtin: true,
  vars: {
    bg: "#ffffff",
    fg: "#1f2328",
    muted: "#656d76",
    border: "#d0d7de",
    keyword: "#cf222e",
    string: "#0a3069",
    comment: "#6e7781",
    number: "#0550ae",
    tag: "#116329",
    highlight: "rgb(9 105 218 / 0.08)",
    "scrollbar-thumb": "color-mix(in oklab, #1f2328 22%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #1f2328 42%, transparent)",
    radius: "var(--star-radius-md)",
    shadow: "var(--star-shadow-card)",
    font: "var(--star-font-mono)",
  },
});

/** Nord：低饱和极地蓝，冷色语法 */
export const nordCodeStyle = defineCodeStylePack({
  id: "nord",
  label: "Nord 极地",
  description: "低饱和极地蓝灰，冷色语法与柔和边界",
  tone: "dark",
  builtin: true,
  vars: {
    bg: "#2e3440",
    fg: "#eceff4",
    muted: "#a3abb8",
    border: "#434c5e",
    keyword: "#81a1c1",
    string: "#a3be8c",
    comment: "#7b8494",
    number: "#b48ead",
    tag: "#88c0d0",
    highlight: "rgb(136 192 208 / 0.12)",
    "scrollbar-thumb": "color-mix(in oklab, #eceff4 24%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #eceff4 46%, transparent)",
    radius: "var(--star-radius-lg)",
    shadow: "var(--star-shadow-card)",
    font: "var(--star-font-mono)",
  },
});

/** Dracula：紫黑底色与高饱和语法色 */
export const draculaCodeStyle = defineCodeStylePack({
  id: "dracula",
  label: "Dracula",
  description: "紫黑底色，高饱和粉紫与青绿语法色",
  tone: "dark",
  builtin: true,
  vars: {
    bg: "#282a36",
    fg: "#f8f8f2",
    muted: "#9aa0b5",
    border: "#44475a",
    keyword: "#ff79c6",
    string: "#f1fa8c",
    comment: "#8b90a8",
    number: "#bd93f9",
    tag: "#8be9fd",
    highlight: "rgb(189 147 249 / 0.14)",
    "scrollbar-thumb": "color-mix(in oklab, #f8f8f2 24%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #f8f8f2 46%, transparent)",
    radius: "var(--star-radius-lg)",
    shadow: "var(--star-shadow-card)",
    font: "var(--star-font-mono)",
  },
});

/** Solarized 深色：经典青底暖字 */
export const solarizedDarkCodeStyle = defineCodeStylePack({
  id: "solarized-dark",
  label: "Solarized 深",
  description: "经典青黑底，暖黄与青色语法",
  tone: "dark",
  builtin: true,
  vars: {
    bg: "#002b36",
    fg: "#eee8d5",
    muted: "#93a1a1",
    border: "#16404c",
    keyword: "#859900",
    string: "#2aa198",
    comment: "#7f9494",
    number: "#d33682",
    tag: "#b58900",
    highlight: "rgb(42 161 152 / 0.12)",
    "scrollbar-thumb": "color-mix(in oklab, #eee8d5 24%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #eee8d5 46%, transparent)",
    radius: "var(--star-radius-md)",
    shadow: "var(--star-shadow-card)",
    font: "var(--star-font-mono)",
  },
});

/** Solarized 浅色：暖纸底、低对比阅读 */
export const solarizedLightCodeStyle = defineCodeStylePack({
  id: "solarized-light",
  label: "Solarized 浅",
  description: "暖纸底与低对比语法，适合长时间阅读",
  tone: "light",
  builtin: true,
  vars: {
    bg: "#fdf6e3",
    fg: "#073642",
    muted: "#657b83",
    border: "#e3d9bd",
    keyword: "#859900",
    string: "#2aa198",
    comment: "#93a1a1",
    number: "#d33682",
    tag: "#b58900",
    highlight: "rgb(181 137 0 / 0.12)",
    "scrollbar-thumb": "color-mix(in oklab, #073642 22%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #073642 42%, transparent)",
    radius: "var(--star-radius-md)",
    shadow: "var(--star-shadow-card)",
    font: "var(--star-font-mono)",
  },
});

/** Monokai：经典黑底暖黄与荧光语法 */
export const monokaiCodeStyle = defineCodeStylePack({
  id: "monokai",
  label: "Monokai",
  description: "经典黑底、暖黄关键字与荧光强调",
  tone: "dark",
  builtin: true,
  vars: {
    bg: "#272822",
    fg: "#f8f8f2",
    muted: "#a6a69c",
    border: "#49483e",
    keyword: "#f92672",
    string: "#e6db74",
    comment: "#8f908a",
    number: "#ae81ff",
    tag: "#a6e22e",
    highlight: "rgb(230 219 116 / 0.12)",
    "scrollbar-thumb": "color-mix(in oklab, #f8f8f2 24%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #f8f8f2 46%, transparent)",
    radius: "var(--star-radius-sm)",
    shadow: "var(--star-shadow-card)",
    font: "var(--star-font-mono)",
  },
});

/** Rosé Pine：低饱和紫灰与玫瑰色 */
export const rosePineCodeStyle = defineCodeStylePack({
  id: "rose-pine",
  label: "Rosé Pine",
  description: "低饱和紫灰底、玫瑰与鸢尾语法色",
  tone: "dark",
  builtin: true,
  vars: {
    bg: "#191724",
    fg: "#e0def4",
    muted: "#9a93b5",
    border: "#403d52",
    keyword: "#c4a7e7",
    string: "#f6c177",
    comment: "#8a84a8",
    number: "#ebbcba",
    tag: "#9ccfd8",
    highlight: "rgb(196 167 231 / 0.12)",
    "scrollbar-thumb": "color-mix(in oklab, #e0def4 24%, transparent)",
    "scrollbar-thumb-hover": "color-mix(in oklab, #e0def4 46%, transparent)",
    radius: "var(--star-radius-lg)",
    shadow: "var(--star-shadow-card)",
    font: "var(--star-font-mono)",
  },
});

/** 内置代码样式包；CodeBlock 与 CodeStyleProvider 默认全部可用 */
export const BUILTIN_CODE_STYLE_PACKS = [
  midnightCodeStyle,
  paperCodeStyle,
  terminalCodeStyle,
  sketchCodeStyle,
  githubDarkCodeStyle,
  githubLightCodeStyle,
  nordCodeStyle,
  draculaCodeStyle,
  solarizedDarkCodeStyle,
  solarizedLightCodeStyle,
  monokaiCodeStyle,
  rosePineCodeStyle,
] as const;

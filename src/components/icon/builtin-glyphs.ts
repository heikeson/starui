import type { StarIconGlyph, StarIconPath } from "./icon-pack";
import type { IconName } from "./icon";

/** 可安全复制和变换的内置结构化字形 */
export interface BuiltinIconGlyph {
  /** SVG 坐标系 */
  viewBox: "0 0 24 24";
  /** SVG 路径集合 */
  paths: StarIconPath[];
}

const path = (d: string, options: Omit<StarIconPath, "d"> = {}): StarIconPath => ({
  d,
  ...options,
});

/** 内置 32 枚图标的基准 SVG 字形；材质包从这里派生自己的完整字形集。 */
export const BUILTIN_ICON_GLYPHS = {
  activity: {
    viewBox: "0 0 24 24",
    paths: [path("M3 12h4l3-8 4 16 3-8h4")],
  },
  alert: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 3 2.8 19h18.4L12 3Z"),
      path("M12 9v4m0 3h.01"),
    ],
  },
  "arrow-down": {
    viewBox: "0 0 24 24",
    paths: [path("M12 5v14m-6-6 6 6 6-6")],
  },
  "arrow-left": {
    viewBox: "0 0 24 24",
    paths: [path("M19 12H5m6 6-6-6 6-6")],
  },
  "arrow-right": {
    viewBox: "0 0 24 24",
    paths: [path("M5 12h14m-6-6 6 6-6 6")],
  },
  "arrow-up": {
    viewBox: "0 0 24 24",
    paths: [path("M12 19V5m6 6-6-6-6 6")],
  },
  calendar: {
    viewBox: "0 0 24 24",
    paths: [
      path("M5.5 5h13a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"),
      path("M7.5 3v4m9-4v4M3.5 10h17"),
    ],
  },
  check: {
    viewBox: "0 0 24 24",
    paths: [path("m5 12.5 4.5 4.5L19 7.5")],
  },
  "check-circle": {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z"),
      path("m8 12 2.5 2.5L16.5 9"),
    ],
  },
  "chevron-down": {
    viewBox: "0 0 24 24",
    paths: [path("m6.5 9 5.5 5.5L17.5 9")],
  },
  "chevron-left": {
    viewBox: "0 0 24 24",
    paths: [path("m14.5 6.5-5.5 5.5 5.5 5.5")],
  },
  "chevron-right": {
    viewBox: "0 0 24 24",
    paths: [path("m9.5 6.5 5.5 5.5-5.5 5.5")],
  },
  "chevron-up": {
    viewBox: "0 0 24 24",
    paths: [path("m6.5 15 5.5-5.5 5.5 5.5")],
  },
  clock: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z"),
      path("M12 7v5l3.5 2"),
    ],
  },
  close: {
    viewBox: "0 0 24 24",
    paths: [path("m6 6 12 12M18 6 6 18")],
  },
  copy: {
    viewBox: "0 0 24 24",
    paths: [
      path("M10 8h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"),
      path("M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"),
    ],
  },
  "external-link": {
    viewBox: "0 0 24 24",
    paths: [
      path("M13 5h6v6m0-6-9 9"),
      path("M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"),
    ],
  },
  heart: {
    viewBox: "0 0 24 24",
    paths: [
      path("M20.3 5.7a5 5 0 0 0-7.1 0L12 6.9l-1.2-1.2a5 5 0 0 0-7.1 7.1l1.2 1.2L12 21l7.1-7 1.2-1.2a5 5 0 0 0 0-7.1Z"),
    ],
  },
  home: {
    viewBox: "0 0 24 24",
    paths: [
      path("m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1V10Z"),
    ],
  },
  info: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z"),
      path("M12 11v5m0-8h.01"),
    ],
  },
  menu: {
    viewBox: "0 0 24 24",
    paths: [path("M4 6h16M4 12h16M4 18h16")],
  },
  minus: {
    viewBox: "0 0 24 24",
    paths: [path("M5 12h14")],
  },
  moon: {
    viewBox: "0 0 24 24",
    paths: [
      path("M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5 8.5 8.5 0 1 0 20.5 14.3Z"),
    ],
  },
  plus: {
    viewBox: "0 0 24 24",
    paths: [path("M12 5v14M5 12h14")],
  },
  search: {
    viewBox: "0 0 24 24",
    paths: [
      path("M10.8 4a6.8 6.8 0 1 0 0 13.6 6.8 6.8 0 1 0 0-13.6Z"),
      path("m16 16 4.5 4.5"),
    ],
  },
  settings: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z"),
      path(
        "m19.4 15 .1.1 1.2.9-1.2 2.1-1.4-.5a8 8 0 0 1-1.8 1l-.2 1.5h-2.5l-.3-1.5a8 8 0 0 1-1.8-1l-1.4.5-1.2-2.1 1.2-.9a7 7 0 0 1 0-2l-1.2-.9 1.2-2.1 1.4.5a8 8 0 0 1 1.8-1l.3-1.5h2.5l.2 1.5a8 8 0 0 1 1.8 1l1.4-.5 1.2 2.1-1.2.9a7 7 0 0 1 0 2Z",
        { transform: "translate(-1 -1) scale(.92)" },
      ),
    ],
  },
  sparkles: {
    viewBox: "0 0 24 24",
    paths: [
      path("m12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3Z"),
      path("m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"),
      path("m5 3 .7 1.8L7.5 5.5l-1.8.7L5 8l-.7-1.8-1.8-.7 1.8-.7L5 3Z"),
    ],
  },
  star: {
    viewBox: "0 0 24 24",
    paths: [
      path("m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"),
    ],
  },
  sun: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z"),
      path("M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"),
    ],
  },
  trash: {
    viewBox: "0 0 24 24",
    paths: [
      path("M4 7h16m-10 4v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"),
    ],
  },
  user: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z"),
      path("M4 21a8 8 0 0 1 16 0"),
    ],
  },
  warning: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 3 2.8 19h18.4L12 3Z"),
      path("M12 9v4m0 3h.01"),
    ],
  },
} satisfies Record<IconName, BuiltinIconGlyph>;

/** 把内置结构化字形转换为 Icon 可渲染的字形。 */
export function createBuiltinGlyph(name: IconName): StarIconGlyph {
  return BUILTIN_ICON_GLYPHS[name];
}

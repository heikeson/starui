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

/** 内置 64 枚图标的基准 SVG 字形；材质包从这里派生自己的完整字形集。 */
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
  bookmark: {
    viewBox: "0 0 24 24",
    paths: [path("M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1Z")],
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
  code: {
    viewBox: "0 0 24 24",
    paths: [
      path("m8 7-5 5 5 5"),
      path("m16 7 5 5-5 5"),
      path("m14 4-4 16"),
    ],
  },
  copy: {
    viewBox: "0 0 24 24",
    paths: [
      path("M10 8h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"),
      path("M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"),
    ],
  },
  download: {
    viewBox: "0 0 24 24",
    paths: [path("M12 4v11m-4.5-4.5L12 15l4.5-4.5M4.5 19h15")],
  },
  edit: {
    viewBox: "0 0 24 24",
    paths: [
      path("M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3Z"),
      path("m14.5 7.5 2 2"),
    ],
  },
  "external-link": {
    viewBox: "0 0 24 24",
    paths: [
      path("M13 5h6v6m0-6-9 9"),
      path("M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"),
    ],
  },
  eye: {
    viewBox: "0 0 24 24",
    paths: [
      path("M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"),
      path("M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z"),
    ],
  },
  "eye-off": {
    viewBox: "0 0 24 24",
    paths: [
      path("m4 4 16 16"),
      path("M9.9 5.9A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.6 3.3M6.2 8A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5c1 0 1.9-.2 2.8-.5"),
      path("M10 10a3 3 0 0 0 4 4"),
    ],
  },
  file: {
    viewBox: "0 0 24 24",
    paths: [
      path("M7 3h7l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"),
      path("M14 3v4h4"),
    ],
  },
  filter: {
    viewBox: "0 0 24 24",
    paths: [path("M4 5h16l-6 7v5l-4 2v-7L4 5Z")],
  },
  folder: {
    viewBox: "0 0 24 24",
    paths: [
      path("M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7Z"),
    ],
  },
  globe: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z"),
      path("M3 12h18"),
      path("M12 3c2.4 2.4 3.6 5.4 3.6 9s-1.2 6.6-3.6 9c-2.4-2.4-3.6-5.4-3.6-9S9.6 5.4 12 3Z"),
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
  image: {
    viewBox: "0 0 24 24",
    paths: [
      path("M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"),
      path("M4 16l4.5-4.5 4 4 2.5-2.5L20 18"),
      path("M8.5 8.5h.01"),
    ],
  },
  info: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z"),
      path("M12 11v5m0-8h.01"),
    ],
  },
  layers: {
    viewBox: "0 0 24 24",
    paths: [
      path("m12 3 9 5-9 5-9-5 9-5Z"),
      path("m3 12 9 5 9-5"),
      path("m3 16 9 5 9-5"),
    ],
  },
  link: {
    viewBox: "0 0 24 24",
    paths: [
      path("M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"),
      path("M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"),
    ],
  },
  lock: {
    viewBox: "0 0 24 24",
    paths: [
      path("M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z"),
      path("M8 11V8a4 4 0 0 1 8 0v3"),
    ],
  },
  mail: {
    viewBox: "0 0 24 24",
    paths: [
      path("M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z"),
      path("m3.5 7 8.5 6 8.5-6"),
    ],
  },
  "map-pin": {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"),
      path("M12 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5Z"),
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
  pause: {
    viewBox: "0 0 24 24",
    paths: [path("M8 5v14M16 5v14")],
  },
  phone: {
    viewBox: "0 0 24 24",
    paths: [
      path("M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"),
    ],
  },
  play: {
    viewBox: "0 0 24 24",
    paths: [path("m8 5 11 7-11 7V5Z")],
  },
  plus: {
    viewBox: "0 0 24 24",
    paths: [path("M12 5v14M5 12h14")],
  },
  refresh: {
    viewBox: "0 0 24 24",
    paths: [
      path("M20 12a8 8 0 0 1-13.7 5.6M4 12a8 8 0 0 1 13.7-5.6"),
      path("M17.7 2.5v4h-4M6.3 21.5v-4h4"),
    ],
  },
  save: {
    viewBox: "0 0 24 24",
    paths: [
      path("M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"),
      path("M7 3v5h8V3M7 21v-7h10v7"),
    ],
  },
  search: {
    viewBox: "0 0 24 24",
    paths: [
      path("M10.8 4a6.8 6.8 0 1 0 0 13.6 6.8 6.8 0 1 0 0-13.6Z"),
      path("m16 16 4.5 4.5"),
    ],
  },
  send: {
    viewBox: "0 0 24 24",
    paths: [
      path("M21 3 10.5 13.5"),
      path("M21 3l-6.5 18-4-7.5L3 9.5 21 3Z"),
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
  share: {
    viewBox: "0 0 24 24",
    paths: [
      path("M18 3a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM6 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6ZM18 15a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z"),
      path("m8.6 10.5 6.8-4M8.6 13.5l6.8 4"),
    ],
  },
  shield: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 3 4.5 6v5.5c0 4.3 3 8 7.5 9.5 4.5-1.5 7.5-5.2 7.5-9.5V6L12 3Z"),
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
  terminal: {
    viewBox: "0 0 24 24",
    paths: [
      path("M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"),
      path("m7 9 3 3-3 3M12.5 15H17"),
    ],
  },
  "thumbs-down": {
    viewBox: "0 0 24 24",
    paths: [
      path("M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3Zm0 0 4.2-7.5a1.7 1.7 0 0 1 3 1.4L13 11h5.5a2 2 0 0 1 2 2.5l-1.4 5.5a2 2 0 0 1-2 1.5H7"),
    ],
  },
  "thumbs-up": {
    viewBox: "0 0 24 24",
    paths: [
      path("M7 13V4H4a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h3Zm0 0 4.2 7.5a1.7 1.7 0 0 0 3-1.4L13 13h5.5a2 2 0 0 0 2-2.5l-1.4-5.5a2 2 0 0 0-2-1.5H7"),
    ],
  },
  trash: {
    viewBox: "0 0 24 24",
    paths: [
      path("M4 7h16m-10 4v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"),
    ],
  },
  unlock: {
    viewBox: "0 0 24 24",
    paths: [
      path("M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z"),
      path("M8 11V8a4 4 0 0 1 7.5-2"),
    ],
  },
  upload: {
    viewBox: "0 0 24 24",
    paths: [path("M12 15V4m-4.5 4.5L12 4l4.5 4.5M4.5 19h15")],
  },
  user: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z"),
      path("M4 21a8 8 0 0 1 16 0"),
    ],
  },
  volume: {
    viewBox: "0 0 24 24",
    paths: [
      path("M4 9.5h3.3L12 5.6v12.8L7.3 14.5H4a.8.8 0 0 1-.8-.8v-3.4a.8.8 0 0 1 .8-.8Z", {
        fill: "currentColor",
        stroke: "none",
      }),
      path("M15.3 9a4.3 4.3 0 0 1 0 6"),
      path("M18 6.4a7.8 7.8 0 0 1 0 11.2"),
    ],
  },
  "volume-x": {
    viewBox: "0 0 24 24",
    paths: [
      path("M4 9.5h3.3L12 5.6v12.8L7.3 14.5H4a.8.8 0 0 1-.8-.8v-3.4a.8.8 0 0 1 .8-.8Z", {
        fill: "currentColor",
        stroke: "none",
      }),
      path("m15.5 9.5 4.5 5M20 9.5l-4.5 5"),
    ],
  },
  warning: {
    viewBox: "0 0 24 24",
    paths: [
      path("M12 3 2.8 19h18.4L12 3Z"),
      path("M12 9v4m0 3h.01"),
    ],
  },
  zap: {
    viewBox: "0 0 24 24",
    paths: [path("M13 2 4 14h7l-1 8 9-12h-7l1-8Z")],
  },
} satisfies Record<IconName, BuiltinIconGlyph>;

/** 把内置结构化字形转换为 Icon 可渲染的字形。 */
export function createBuiltinGlyph(name: IconName): StarIconGlyph {
  return BUILTIN_ICON_GLYPHS[name];
}

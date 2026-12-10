import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import type { IconName } from "../../../icon/icon";
import { deriveIconFamily, materialGlyph } from "./material-glyphs";

const path = (d: string, options: Omit<StarIconPath, "d"> = {}): StarIconPath => ({
  d,
  ...options,
});

/** 像素艺术：8-bit 直角轮廓、4px 节奏与块面切角。 */
export const PIXEL_MATERIAL_ICONS: Record<IconName, StarIconGlyph> = deriveIconFamily(
  {
    strokeWidth: 2,
    transform: "translate(.45 .45) scale(.96)",
  },
  {
    activity: materialGlyph([path("M2 12h4V8h4v8h4V4h4v8h4")]),
    alert: materialGlyph([
      path("M10 2h4v6h4v4h4v4h-4v4h-4v2h-4v-2H6v-4H2v-4h4V8h4V2Z"),
      path("M11 8h2v6h-2zM11 16h2v2h-2z", { fill: "currentColor", stroke: "none" }),
    ]),
    "arrow-down": materialGlyph([path("M10 3h4v12h4v-3h3v3h-3v3h-3v3h-2v-3H7v-3H4v-3h3v3h3V3Z")]),
    "arrow-left": materialGlyph([path("M3 10h3V7h3V4h3v4h-3v3h12v2H9v3h3v4H9v-3H6v-3H3v-4Z")]),
    "arrow-right": materialGlyph([path("M21 10h-3V7h-3V4h-3v4h3v3H3v2h12v3h-3v4h3v-3h3v-3h3v-4Z")]),
    "arrow-up": materialGlyph([path("M10 21h4V9h4v3h3v-3h-3V6h-3V3h-2v3H7v3H4v3h3V9h3v12Z")]),
    calendar: materialGlyph([
      path("M4 4h16v18H4V4Zm0 6h16M8 2h2v4H8zm6 0h2v4h-2z"),
      path("M8 14h2v2H8zm4 0h2v2h-2zm4 0h2v2h-2z", { fill: "currentColor", stroke: "none" }),
    ]),
    check: materialGlyph([path("M3 12h3v3h3v3h3v-3h3V9h3V6h3")]),
    "check-circle": materialGlyph([
      path("M9 3h6v2h3v3h2v8h-2v3h-3v2H9v-2H6v-3H4V8h2V5h3V3Z"),
      path("M7 12h3v3h2v-2h3v-3h2v3h-2v3h-3v2H9v-2H7v-3Z"),
    ]),
    clock: materialGlyph([
      path("M9 3h6v2h3v3h2v8h-2v3h-3v2H9v-2H6v-3H4V8h2V5h3V3Z"),
      path("M11 7h2v6h4v2h-6V7Z"),
    ]),
    close: materialGlyph([path("M5 5h4v4h2v2h2V9h2V5h4v4h-2v2h-2v2h2v2h2v4h-4v-4h-2v-2h-2v2H9v4H5v-4h2v-2h2v-2H7V9H5V5Z")]),
    copy: materialGlyph([path("M8 8h12v12H8V8Zm2-2h2V4h8v2h2v8h-2v2h-2")]),
    "external-link": materialGlyph([path("M13 3h8v8h-4V9h-2v2h-2v2h-2v2H9v2H3v-8h6V7h4V3Z")]),
    heart: materialGlyph([path("M4 6h4V4h8v2h4v8h-2v2h-2v2h-2v2h-4v-2H8v-2H6v-2H4V6Z")]),
    home: materialGlyph([path("M10 2h4v4h4v4h4v12h-6v-6h-4v6H2V10h4V6h4V2Z")]),
    menu: materialGlyph([path("M3 5h18v3H3zm0 6h18v3H3zm0 6h18v3H3z")]),
    minus: materialGlyph([path("M4 10h16v4H4z")]),
    moon: materialGlyph([path("M6 3h10v2h2v4h2v6h-2v4h-2v2H6v-2H2v-2H0V9h2V5h4V3Z", { fill: "currentColor", stroke: "none" })]),
    plus: materialGlyph([path("M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7V3Z")]),
    search: materialGlyph([
      path("M9 3h6v2h3v3h2v6h-2v3h-3v2H9v-2H6v-3H4V8h2V5h3V3Z"),
      path("M16 16h3v3h3v3h-3v-3h-3v-3Z"),
    ]),
    settings: materialGlyph([
      path("M9 2h6v3h3v3h3v8h-3v3h-3v3H9v-3H6v-3H3V8h3V5h3V2Z"),
      path("M9 9h6v6H9z"),
    ]),
    sparkles: materialGlyph([
      path("M10 1h4v6h5v4h5v2h-5v4h-4v6h-4v-6H6v-4H1v-2h5V7h4V1Z"),
      path("M18 2h3v3h3v3h-3v3h-3V8h-3V5h3V2Z"),
    ]),
    star: materialGlyph([path("M10 2h4v5h5v4h3v3h-5v4h-2v4h-6v-4H7v-4H2v-3h3V7h5V2Z")]),
    sun: materialGlyph([
      path("M9 8h6v8H9zM10 2h4v4h-4zm0 16h4v4h-4zM2 10h4v4H2zm16 0h4v4h-4z"),
      path("M4 4h3v3H4zm13 0h3v3h-3zm0 13h3v3h-3zM4 17h3v3H4z"),
    ]),
    trash: materialGlyph([path("M4 5h16v4h-2v12H6V9H4V5Zm5 7v6h2v-6h-2Zm4 0v6h2v-6h-2ZM9 2h6v3H9z")]),
    user: materialGlyph([path("M9 3h6v3h3v5h-3v3H9v-3H6V6h3V3ZM4 20h2v-3h3v-2h6v2h3v3h2v2H4v-2Z")]),
    warning: materialGlyph([
      path("M10 2h4v6h4v4h4v4h-4v4h-4v2h-4v-2H6v-4H2v-4h4V8h4V2Z"),
      path("M11 7h2v7h-2zm0 9h2v2h-2z", { fill: "currentColor", stroke: "none" }),
    ]),
  },
);

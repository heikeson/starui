import { BUILTIN_ICON_GLYPHS } from "../../../icon/builtin-glyphs";
import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import type { IconName } from "../../../icon/icon";
import { augmentGlyph, deriveGlyph, deriveIconFamily, materialGlyph } from "./material-glyphs";

const path = (d: string, options: Omit<StarIconPath, "d"> = {}): StarIconPath => ({
  d,
  ...options,
});

function bold(
  name: keyof typeof BUILTIN_ICON_GLYPHS,
  extras: StarIconPath[] = [],
): StarIconGlyph {
  const glyph = BUILTIN_ICON_GLYPHS[name];
  const block = deriveGlyph(glyph, {
    opacity: 0.24,
    strokeWidth: 3.2,
    transform: "translate(1 1)",
  });
  const main = augmentGlyph(glyph, extras, { strokeWidth: 2.55 });
  return materialGlyph([...block.paths, ...main.paths]);
}

/** 新野兽派：粗墨框、硬偏移、断角和物理海报感。 */
export const BRUTAL_MATERIAL_ICONS: Record<IconName, StarIconGlyph> = deriveIconFamily(
  { strokeWidth: 2.55 },
  {
    activity: materialGlyph([
      path("M2 12h4l3-8 4 16 3-8h6"),
      path("M2 12h19", { opacity: 0.22, strokeWidth: 5, transform: "translate(1 1)" }),
    ]),
    alert: bold("alert", [path("M7 19.5 10 3M14 3l3 16.5")]),
    "arrow-down": bold("arrow-down", [path("M3 4h18M3 20h18")]),
    "arrow-left": bold("arrow-left", [path("M4 4v16m16-16v16")]),
    "arrow-right": bold("arrow-right", [path("M4 4v16m16-16v16")]),
    "arrow-up": bold("arrow-up", [path("M3 4h18M3 20h18")]),
    calendar: bold("calendar", [
      path("M5 3h14v3H5zM3 10h18v10H3z"),
      path("M8 14h2v2H8zm6 0h2v2h-2z", { fill: "currentColor", stroke: "none" }),
    ]),
    check: materialGlyph([
      path("M3 12h6v6h4V9h8"),
      path("M3 12h18", { opacity: 0.2, strokeWidth: 5, transform: "translate(1 1)" }),
    ]),
    "check-circle": bold("check-circle", [path("M3 12h3m12 0h3M12 3v3m0 12v3")]),
    close: materialGlyph([
      path("M5 5h4l3 3 3-3h4l-3 7 3 7h-4l-3-3-3 3H5l3-7-3-7Z"),
      path("M6 6h13", { opacity: 0.2, strokeWidth: 5, transform: "translate(1 1)" }),
    ]),
    copy: bold("copy", [path("M8 7h12v12H8zM4 4h12v3M4 4v12h3")]),
    "external-link": bold("external-link", [path("M13 4h7v7M4 20 19 5M4 5h7M4 5v7")]),
    heart: bold("heart", [path("M4 6 12 14 20 6M4 18l8-8 8 8")]),
    home: bold("home", [path("M3 10 12 2l9 8M4 20h16M8 20v-8h8v8")]),
    menu: materialGlyph([
      path("M3 4h18v4H3zm0 6h18v4H3zm0 6h18v4H3z"),
      path("M4 5h18v4H4z", { opacity: 0.2, transform: "translate(1 1)" }),
    ]),
    sparkles: materialGlyph([
      path("M12 1 14 8l7 4-7 3-2 8-2-8-8-3 8-3 2-8Z"),
      path("M19 2h4v4h-4zM3 18h4v4H3z"),
      path("M12 2 14 9l7 3", { opacity: 0.2, strokeWidth: 5, transform: "translate(1 1)" }),
    ]),
    star: bold("star", [path("M3 9.5h18M12 3v18")]),
    sun: bold("sun", [path("M3 9h18v6H3zM9 3h6v18H9z")]),
    trash: bold("trash", [path("M4 6h16v3H4zM6 10h12l-1 11H7L6 10Z")]),
    user: bold("user", [path("M8 3h8v8H8zM4 21h16v-3H4v3Z")]),
    warning: bold("warning", [path("M7 19.5 10 3M14 3l3 16.5")]),
  },
);

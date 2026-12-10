import { BUILTIN_ICON_GLYPHS } from "../../../icon/builtin-glyphs";
import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import type { IconName } from "../../../icon/icon";
import { augmentGlyph, deriveGlyph, deriveIconFamily, materialGlyph } from "./material-glyphs";

const path = (d: string, options: Omit<StarIconPath, "d"> = {}): StarIconPath => ({
  d,
  ...options,
});

function frame(
  name: keyof typeof BUILTIN_ICON_GLYPHS,
  extras: StarIconPath[] = [],
): StarIconGlyph {
  const glyph = BUILTIN_ICON_GLYPHS[name];
  const echo = deriveGlyph(glyph, {
    opacity: 0.24,
    strokeWidth: 1,
    transform: "translate(.55 .55) scale(.9)",
  });
  const main = augmentGlyph(glyph, extras, {
    strokeWidth: 1.55,
    transform: "translate(-.35 -.35) scale(.94)",
  });
  return materialGlyph([...echo.paths, ...main.paths]);
}

/** 科技：切角、准星、分段线与扫描式双层轮廓。 */
export const TECH_MATERIAL_ICONS: Record<IconName, StarIconGlyph> = deriveIconFamily(
  {
    strokeWidth: 1.55,
    transform: "translate(-.35 -.35) scale(.94)",
  },
  {
    activity: frame("activity", [
      path("M3 9v6m0-3h3m12 0h3M9 6v3m6-3v3"),
    ]),
    alert: frame("alert", [
      path("M12 6.5v6m0 3h.01"),
      path("M6.5 19.5h-3v-3m17 0v3h-3"),
    ]),
    "arrow-down": frame("arrow-down", [path("M8 5h-3v3m14 0V5h-3")]),
    "arrow-left": frame("arrow-left", [path("M15 5h4v14h-4")]),
    "arrow-right": frame("arrow-right", [path("M5 5h4v14H5")]),
    "arrow-up": frame("arrow-up", [path("M8 19H5v-3m14 0v3h-3")]),
    calendar: frame("calendar", [
      path("M5 7h14M5 10h14"),
      path("M8 3v3m8-3v3M8 14h2m4 0h2M8 17h2m4 0h2"),
    ]),
    check: materialGlyph([
      path("M4.5 12.5h3.2v3.1h3.1v3h3.1v-3h3.1v-3.1h2.5"),
      path("M17 7.2h2.5v3.2"),
    ]),
    "check-circle": frame("check-circle", [path("M12 3v2m0 14v2M3 12h2m14 0h2")]),
    clock: frame("clock", [path("M12 6.5v5.8l3.8 2.1M9 3h6")]),
    close: frame("close", [path("M4 4h3m10 0h3M4 20h3m10 0h3")]),
    copy: frame("copy", [path("M8 8H5v13h13v-3M11 5h8v8")]),
    "external-link": frame("external-link", [
      path("M13 4.5h6.5V11M19 4.5l-9.5 9.5"),
      path("M17.5 13v6.5H4.5V6.5H11"),
    ]),
    home: frame("home", [path("M3 10.5 12 3l9 7.5M6 20V10m12 10V10")]),
    menu: materialGlyph([
      path("M4 6h10v2H4zM8 11h12v2H8zM4 16h14v2H4z"),
    ]),
    plus: materialGlyph([path("M10.5 4h3v6.5H20v3h-6.5V20h-3v-6.5H4v-3h6.5V4Z")]),
    search: frame("search", [path("M10.8 3.5v2m0 10.6v2M3.5 10.8h2m10.6 0h2M17 17l3.5 3.5")]),
    settings: frame("settings", [path("M12 8v2m0 4v2M8 12h2m4 0h2")]),
    sparkles: materialGlyph([
      path("M12 2.5v7m0 5v7M2.5 12h7m5 0h7M5.3 5.3l5 5m3.4 3.4 5 5m0-13.4-5 5m-3.4 3.4-5 5"),
      path("M10.5 10.5h3v3h-3z", { fill: "currentColor", stroke: "none" }),
    ]),
    sun: frame("sun", [path("M12 7.5v2m0 5v2M7.5 12h2m5 0h2")]),
    trash: frame("trash", [path("M5 6.5h14M7.5 6.5v13h9v-13M9.5 10v6m5-6v6")]),
    user: frame("user", [path("M8 3.5h8v3H8zM12 11v4M7 20.5h10")]),
    warning: frame("warning", [path("M8 16h8M12 9.5v4m0 2.5h.01")]),
  },
);

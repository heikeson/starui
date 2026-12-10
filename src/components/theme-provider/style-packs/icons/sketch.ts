import { BUILTIN_ICON_GLYPHS } from "../../../icon/builtin-glyphs";
import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import type { IconName } from "../../../icon/icon";
import { augmentGlyph, deriveGlyph, deriveIconFamily, materialGlyph } from "./material-glyphs";

const path = (d: string, options: Omit<StarIconPath, "d"> = {}): StarIconPath => ({
  d,
  ...options,
});

function ink(
  name: keyof typeof BUILTIN_ICON_GLYPHS,
  extras: StarIconPath[] = [],
): StarIconGlyph {
  const glyph = BUILTIN_ICON_GLYPHS[name];
  const ghost = deriveGlyph(glyph, {
    opacity: 0.28,
    strokeWidth: 1.1,
    transform: "translate(.42 -.34) rotate(.9 12 12)",
  });
  const main = augmentGlyph(glyph, extras, {
    strokeWidth: 1.72,
    transform: "rotate(-.35 12 12)",
  });
  return materialGlyph([...ghost.paths, ...main.paths]);
}

/** 手绘涂鸦：双描线、轻微旋转和不闭合笔触。 */
export const SKETCH_MATERIAL_ICONS: Record<IconName, StarIconGlyph> = deriveIconFamily(
  {
    strokeWidth: 1.72,
    transform: "rotate(-.35 12 12)",
  },
  {
    activity: materialGlyph([
      path("M3.2 12.2h4.1l2.7-7.8 4.5 15.3 2.9-7.5h3.4"),
      path("M3.8 12.8h3.5l2.5-6.9 4.7 14", { opacity: 0.3, strokeWidth: 1.1 }),
    ]),
    alert: ink("alert", [
      path("M8.9 16.4h6.3"),
      path("M11.8 10.1v3.7"),
    ]),
    "arrow-down": ink("arrow-down", [path("M17.9 15.8l-5.7 5.5-6.1-5.4", { opacity: 0.32 })]),
    "arrow-left": ink("arrow-left", [path("M11 6.2 4.7 12l6.1 6", { opacity: 0.32 })]),
    "arrow-right": ink("arrow-right", [path("M13.2 6.1 19.4 12l-6.1 5.9", { opacity: 0.32 })]),
    "arrow-up": ink("arrow-up", [path("M6.2 8.4 12 2.9l6 5.3", { opacity: 0.32 })]),
    calendar: ink("calendar", [
      path("M5.6 5.5 18.2 5M4.2 10.2l15.8-.1"),
      path("M8 3.2 7.6 6.8m8.8-3.5-.1 3.4"),
    ]),
    check: materialGlyph([
      path("m4.7 12.4 4.4 4.6 10-9.8"),
      path("m5.3 13.1 3.8 3.8 9.4-9.3", { opacity: 0.28, strokeWidth: 1.1 }),
    ]),
    "check-circle": ink("check-circle", [path("M19.8 11.5c.1 4.9-3.8 8.8-8.6 8.4-4.3-.3-7.8-4-7.5-8.4")]),
    close: materialGlyph([
      path("m6.2 6.4 11.5 11.2M17.7 6.3 6.1 17.6"),
      path("m6.8 6.9 10.5 10.3", { opacity: 0.26, strokeWidth: 1 }),
    ]),
    copy: ink("copy", [path("M9.3 18.7 17.2 19M18.8 16.9l.1-6.2")]),
    "external-link": ink("external-link", [
      path("M13.2 5.2h5.5v5.4"),
      path("M9.3 5.1 5.1 5l-.2 13.9 13.8-.1"),
    ]),
    heart: ink("heart", [path("M12.2 19.5c-3.4-3.1-6.1-5.6-7.4-8.1-1.3-2.6.3-5.3 2.9-5.4 1.8-.1 3.1 1.1 4.1 2.2")]),
    home: ink("home", [
      path("m3.4 10.1 8.4-6.8 8.8 6.7"),
      path("M4.2 10.4 4 20l15.6.1.1-9.4"),
    ]),
    menu: materialGlyph([
      path("M4 6.2h16M4.3 12h14.8M4 17.8h16"),
      path("M4.7 6.9h14.8M4.1 12.7h13.9", { opacity: 0.26, strokeWidth: 1 }),
    ]),
    sparkles: materialGlyph([
      path("m12 2.8 1.8 6.2 6.2 2-6.2 1.8L12 19l-1.7-6.2-6.3-1.8 6.3-2L12 2.8Z"),
      path("m18.8 14.8.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z", { opacity: 0.35 }),
    ]),
    star: materialGlyph([
      path("m12 2.8 2.9 5.8 6.3.9-4.6 4.5 1.1 6.3-5.7-3.1-5.8 3 1.1-6.2L2.8 9.5l6.4-.9 2.8-5.8Z"),
      path("m12 4.2 2.2 5.4 5.6 1.3-4.1 4.2.4 5.6-4.1-2.8", { opacity: 0.25 }),
    ]),
    sun: ink("sun", [path("M12 7.3c-2.7.1-4.8 2.3-4.7 5 .1 2.5 2.2 4.6 4.8 4.7")]),
    trash: ink("trash", [path("M5.2 7.2h14.5M7 7.5l.9 12.3 8.2.2 1-12.4")]),
    user: ink("user", [path("M7.9 20.8c.3-4 2.1-6.2 4.3-6.2 2.2 0 4 2.1 4.3 6.1")]),
    warning: ink("warning", [path("M8.8 16.5h6.4")]),
  },
);

import { BUILTIN_ICON_GLYPHS } from "../../../icon/builtin-glyphs";
import type { IconName } from "../../../icon/icon";
import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import {
  augmentGlyph,
  deriveIconFamily,
  materialGlyph,
} from "./material-glyphs";

const p = (
  d: string,
  options: Omit<StarIconPath, "d"> = {},
): StarIconPath => ({ d, ...options });

const clayGlow = (
  name: keyof typeof BUILTIN_ICON_GLYPHS,
  highlight: string,
): StarIconGlyph =>
  augmentGlyph(
    BUILTIN_ICON_GLYPHS[name],
    [
      p(highlight, {
        transform: "translate(-.55 -.55)",
        strokeWidth: 1,
        opacity: 0.42,
      }),
      p(highlight, {
        transform: "translate(1.25 1.25)",
        strokeWidth: 2.8,
        opacity: 0.11,
      }),
    ],
    { strokeWidth: 2.6 },
  );

const clayArrow = (d: string): StarIconGlyph =>
  materialGlyph([
    p(d, { strokeWidth: 2.9 }),
    p(d, { transform: "translate(-.6 -.6)", strokeWidth: 1, opacity: 0.28 }),
  ]);

/** 粘土：圆润厚度、柔和高光和轻微外扩。 */
export const CLAY_MATERIAL_ICONS: Record<IconName, StarIconGlyph> = deriveIconFamily(
  { transform: "translate(.8 .8) scale(.94)", strokeWidth: 2.6 },
  {
    activity: clayGlow("activity", "M4.5 11.2h8"),
    alert: augmentGlyph(
      BUILTIN_ICON_GLYPHS.alert,
      [
        p("M12 5.4c1 0 1.5 1 2.8 3.3l3.3 5.7c1.3 2.3.5 3.6-2.2 3.6H7.1c-2.7 0-3.5-1.3-2.2-3.6l3.3-5.7C9.5 6.4 10 5.4 11 5.4Z", {
          strokeWidth: 2.8,
        }),
        p("M9.2 8.2 6.4 13", {
          transform: "translate(-.35 -.4)",
          strokeWidth: 1,
          opacity: 0.35,
        }),
      ],
    ),
    "arrow-down": clayArrow("M12 5v14m-6-6 6 6 6-6"),
    "arrow-left": clayArrow("M19 12H5m6 6-6-6 6-6"),
    "arrow-right": clayArrow("M5 12h14m-6-6 6 6-6 6"),
    "arrow-up": clayArrow("M12 19V5m6 6-6-6-6 6"),
    calendar: clayGlow("calendar", "M5.3 10.6h13.4"),
    "check-circle": clayGlow("check-circle", "M7.8 10.3a5.2 5.2 0 0 1 8.4-.6"),
    clock: clayGlow("clock", "M8.6 8.5a4.7 4.7 0 0 1 6.8.3"),
    heart: clayGlow("heart", "M8.3 7.4c2.2-.3 4.1.8 5.5 3.6"),
    home: clayGlow("home", "m5.2 10.4 6.8-5.1 6.8 5.1"),
    info: clayGlow("info", "M8.5 8.5a5 5 0 0 1 7 0"),
    moon: clayGlow("moon", "M12.8 5.5a6.5 6.5 0 0 0 4.9 10.4"),
    sparkles: clayGlow("sparkles", "m12 6.8 1.1 3.1 3.1 1.1-3.1 1.1L12 15.2l-1.1-3.1L7.8 11l3.1-1.1L12 6.8Z"),
    star: clayGlow("star", "m10.1 8.1 1.9-3.5 1.9 3.5 3.9.6"),
    sun: clayGlow("sun", "M8.5 8.5a5 5 0 0 1 7 0"),
    user: clayGlow("user", "M8.7 7.2a3.3 3.3 0 0 1 6.6.1"),
    warning: clayGlow("warning", "M12 5.5 17.4 16H6.6L12 5.5Z"),
  },
);

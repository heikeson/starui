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

const celArrow = (d: string): StarIconGlyph =>
  materialGlyph([
    p(d, { strokeWidth: 2.8 }),
    p(d, { transform: "translate(1 1)", strokeWidth: 1, opacity: 0.24 }),
  ]);

const celLayer = (name: keyof typeof BUILTIN_ICON_GLYPHS, accent: string): StarIconGlyph =>
  augmentGlyph(
    BUILTIN_ICON_GLYPHS[name],
    [
      p(accent, { strokeWidth: 1.1, opacity: 0.3 }),
      p(accent, {
        transform: "translate(1 1)",
        strokeWidth: 3.2,
        opacity: 0.13,
      }),
    ],
    { strokeWidth: 2.45 },
  );

/** 赛璐璐：粗墨边、平涂块面和硬高光。 */
export const CEL_MATERIAL_ICONS: Record<IconName, StarIconGlyph> = deriveIconFamily(
  { transform: "scale(.93) translate(.9 .9)", strokeWidth: 2.45 },
  {
    activity: celLayer("activity", "M3 12h18"),
    alert: celLayer("alert", "M12 5.2 18.2 17H5.8L12 5.2Z"),
    "arrow-down": celArrow("M12 5v14m-6-6 6 6 6-6"),
    "arrow-up": celArrow("M12 19V5m6 6-6-6-6 6"),
    calendar: celLayer("calendar", "M5 11h14"),
    check: celArrow("m5 12.5 4.5 4.5L19 7.5"),
    "check-circle": augmentGlyph(
      BUILTIN_ICON_GLYPHS["check-circle"],
      [
        p("M6 15.5a6.4 6.4 0 0 0 10.9-1.2", { strokeWidth: 1.1, opacity: 0.32 }),
        p("m8 12 2.5 2.5L16.5 9", {
          transform: "translate(1 1)",
          strokeWidth: 3.4,
          opacity: 0.14,
        }),
      ],
      { strokeWidth: 2.6 },
    ),
    clock: celLayer("clock", "M8.3 8.3a5.2 5.2 0 0 1 7.1 0"),
    heart: celLayer("heart", "M8 7.2c2.7.2 4.4 1.7 5.8 4.8"),
    home: celLayer("home", "m4.5 10.5 7.5-5.8 7.5 5.8"),
    info: celLayer("info", "M8.2 8.2a5.4 5.4 0 0 1 7.6 0"),
    moon: celLayer("moon", "M12.2 5.2a6.8 6.8 0 0 0 5.5 10.9"),
    sparkles: celLayer("sparkles", "m12 6 1.2 3.4 3.4 1.2-3.4 1.2-1.2 3.4-1.2-3.4-3.4-1.2 3.4-1.2L12 6Z"),
    star: celLayer("star", "m10 8 2-3.8 2 3.8 4.2.6-3.1 3"),
    sun: celLayer("sun", "M8.3 8.3a5.2 5.2 0 0 1 7.1 0"),
    warning: celLayer("warning", "M12 5.2 18.2 17H5.8L12 5.2Z"),
  },
);

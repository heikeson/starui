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

const glassLayer = (
  name: keyof typeof BUILTIN_ICON_GLYPHS,
  glint: string,
): StarIconGlyph =>
  augmentGlyph(
    BUILTIN_ICON_GLYPHS[name],
    [
      p(glint, {
        transform: "translate(-.5 -.5)",
        strokeWidth: 0.8,
        opacity: 0.46,
      }),
      p(glint, {
        transform: "translate(.55 .55)",
        strokeWidth: 0.55,
        opacity: 0.2,
      }),
    ],
    { strokeWidth: 1.45 },
  );

const glassArrow = (d: string): StarIconGlyph =>
  materialGlyph([
    p(d),
    p(d, { transform: "translate(-.4 -.4)", strokeWidth: 0.62, opacity: 0.42 }),
  ]);

/** 液态玻璃：内缩轮廓、细亮边与折射叠影。 */
export const LIQUID_GLASS_MATERIAL_ICONS: Record<IconName, StarIconGlyph> =
  deriveIconFamily(
    { transform: "translate(1.1 1.1) scale(.91)", strokeWidth: 1.45 },
    {
      activity: glassLayer("activity", "M4.2 11.2h5"),
      alert: glassLayer("alert", "M12 5.5 16.9 15H7.1L12 5.5Z"),
      "arrow-down": glassArrow("M12 5v14m-6-6 6 6 6-6"),
      "arrow-left": glassArrow("M19 12H5m6 6-6-6 6-6"),
      "arrow-right": glassArrow("M5 12h14m-6-6 6 6-6 6"),
      "arrow-up": glassArrow("M12 19V5m6 6-6-6-6 6"),
      calendar: glassLayer("calendar", "M5 10.7h14"),
      "check-circle": glassLayer("check-circle", "M7.7 10.1a5 5 0 0 1 7.9-.1"),
      clock: glassLayer("clock", "M8.4 8.4a5 5 0 0 1 6.7.1"),
      heart: glassLayer("heart", "M8.2 7.3c2.4-.2 4.1 1 5.5 3.6"),
      home: glassLayer("home", "m5 10.3 7-5.5 7 5.5"),
      info: glassLayer("info", "M8.4 8.4a5 5 0 0 1 6.7.1"),
      moon: glassLayer("moon", "M12.6 5.5a6.3 6.3 0 0 0 4.8 10"),
      search: glassLayer("search", "M7.8 8.4a4 4 0 0 1 4.8-2.4"),
      sparkles: glassLayer("sparkles", "m12 6.6 1.2 3.3 3.3 1.2-3.3 1.2L12 15.6l-1.2-3.3L7.5 11l3.3-1.2L12 6.6Z"),
      star: glassLayer("star", "m9.8 8.2 2.2-3.8 2.2 3.8"),
      sun: glassLayer("sun", "M8.4 8.4a5 5 0 0 1 6.7.1"),
      user: glassLayer("user", "M8.7 7.2a3.3 3.3 0 0 1 6.4.3"),
      warning: glassLayer("warning", "M12 5.6 17.2 15.6H6.8L12 5.6Z"),
    },
  );

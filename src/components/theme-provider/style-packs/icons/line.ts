import { BUILTIN_ICON_GLYPHS } from "../../../icon/builtin-glyphs";
import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import type { IconName } from "../../../icon/icon";
import { augmentGlyph, deriveIconFamily, materialGlyph } from "./material-glyphs";

const path = (d: string, options: Omit<StarIconPath, "d"> = {}): StarIconPath => ({
  d,
  ...options,
});

const line = (
  name: keyof typeof BUILTIN_ICON_GLYPHS,
  extras: StarIconPath[] = [],
): StarIconGlyph => augmentGlyph(BUILTIN_ICON_GLYPHS[name], extras, { strokeWidth: 1.65 });

/** 素面：一致的 24px 光学网格、克制圆角与清晰单线节奏。 */
export const LINE_MATERIAL_ICONS: Record<IconName, StarIconGlyph> = deriveIconFamily(
  { strokeWidth: 1.65 },
  {
    activity: materialGlyph([path("M3 12h4l2.6-6 4.8 12L17 12h4")]),
    alert: line("alert", [path("M9.4 16.5h5.2")]),
    "arrow-down": materialGlyph([path("M12 4.5v14m-5-5 5 5 5-5")]),
    "arrow-left": materialGlyph([path("M19.5 12h-15m5-5-5 5 5 5")]),
    "arrow-right": materialGlyph([path("M4.5 12h15m-5-5 5 5-5 5")]),
    "arrow-up": materialGlyph([path("M12 19.5v-14m-5 5 5-5 5 5")]),
    calendar: line("calendar", [path("M8 14h2m4 0h2M8 17.5h2m4 0h2")]),
    check: materialGlyph([path("m4.5 12.5 4.8 4.5L19.5 7")]),
    "check-circle": line("check-circle", [path("M12 7.5v1m0 7v1")]),
    close: materialGlyph([path("m5.5 5.5 13 13m0-13-13 13")]),
    "external-link": line("external-link", [path("M9.5 5H5.5v13h13v-4")]),
    home: line("home", [path("M8 20.5v-6h8v6M6.5 10.2 12 5.5l5.5 4.7")]),
    menu: materialGlyph([path("M4 6.5h16M4 12h12M4 17.5h16")]),
    sparkles: materialGlyph([
      path("m12 2.8 1.7 6.4 6.5 1.8-6.5 1.8L12 19.2l-1.7-6.4L3.8 11l6.5-1.8L12 2.8Z"),
      path("m19 15 .7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7L19 15Z"),
    ]),
    sun: line("sun", [path("M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 1 0 0-9.6Z")]),
    user: line("user", [path("M8.5 20.5a3.5 3.5 0 0 1 7 0")]),
    warning: line("warning", [path("M9.4 16.5h5.2")]),
  },
);

import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import type { IconName } from "../../../icon/icon";
import { BUILTIN_ICON_GLYPHS } from "../../../icon/builtin-glyphs";
import {
  augmentGlyph,
  deriveIconFamily,
  materialGlyph,
} from "./material-glyphs";

const path = (d: string, options: Omit<StarIconPath, "d"> = {}): StarIconPath => ({
  d,
  ...options,
});

const base = {
  transform: "translate(.72 .72) scale(.94)",
  strokeWidth: 1.55,
} as const;

const highlight = path("M12 3a9 9 0 0 0-8.2 5.3", {
  transform: "translate(-.55 -.55) scale(.96)",
  opacity: 0.28,
  strokeWidth: 1,
});

const overrides = {
  activity: augmentGlyph(
    BUILTIN_ICON_GLYPHS.activity,
    [
      path("M3.8 11.3h3.4l2.6-6.8 3.5 14 2.9-7h4", {
        transform: "translate(.55 .55)",
        opacity: 0.16,
      }),
    ],
    base,
  ),
  alert: augmentGlyph(
    BUILTIN_ICON_GLYPHS.alert,
    [
      path("M12 4.2 4.5 17.4h15L12 4.2Z", {
        fill: "currentColor",
        stroke: "none",
        opacity: 0.06,
      }),
      path("M11.28 5.6 4.55 17.5", {
        transform: "translate(.55 .55)",
        opacity: 0.15,
      }),
    ],
    base,
  ),
  "arrow-down": augmentGlyph(
    BUILTIN_ICON_GLYPHS["arrow-down"],
    [path("M12 4.7v13.2m-5.3-5.4 5.3 5.4 5.3-5.4", {
      transform: "translate(.55 .55)",
      opacity: 0.14,
    })],
    base,
  ),
  "arrow-left": augmentGlyph(
    BUILTIN_ICON_GLYPHS["arrow-left"],
    [path("M19.3 12H6.1m5.3 5.3L6.1 12l5.3-5.3", {
      transform: "translate(.55 .55)",
      opacity: 0.14,
    })],
    base,
  ),
  "arrow-right": augmentGlyph(
    BUILTIN_ICON_GLYPHS["arrow-right"],
    [path("M4.7 12h13.2m-5.3-5.3 5.3 5.3-5.3 5.3", {
      transform: "translate(.55 .55)",
      opacity: 0.14,
    })],
    base,
  ),
  "arrow-up": augmentGlyph(
    BUILTIN_ICON_GLYPHS["arrow-up"],
    [path("M12 19.3V6.1m-5.3 5.3L12 6.1l5.3 5.3", {
      transform: "translate(.55 .55)",
      opacity: 0.14,
    })],
    base,
  ),
  calendar: augmentGlyph(
    BUILTIN_ICON_GLYPHS.calendar,
    [path("M4.2 9.5h16.1M6.5 6.1h11.6", {
      transform: "translate(.45 .45)",
      opacity: 0.16,
    })],
    base,
  ),
  check: augmentGlyph(
    BUILTIN_ICON_GLYPHS.check,
    [path("m5.4 13 4.2 4.2 9.7-9.5", {
      transform: "translate(.55 .55)",
      opacity: 0.15,
    })],
    base,
  ),
  "check-circle": augmentGlyph(
    BUILTIN_ICON_GLYPHS["check-circle"],
    [
      path("M12 3.2a8.8 8.8 0 1 1-6.2 2.6", {
        transform: "translate(-.55 -.55)",
        opacity: 0.25,
        strokeWidth: 1,
      }),
      highlight,
    ],
    base,
  ),
  clock: augmentGlyph(
    BUILTIN_ICON_GLYPHS.clock,
    [
      path("M12 6.8v5.4l3.8 2.1", {
        transform: "translate(.5 .5)",
        opacity: 0.15,
      }),
      path("M7.3 7.7a6.8 6.8 0 0 0 .1 8.8", {
        opacity: 0.18,
        strokeWidth: 1,
      }),
    ],
    base,
  ),
  heart: augmentGlyph(
    BUILTIN_ICON_GLYPHS.heart,
    [path("M18.7 6.5c-1.2-1.2-3-1.4-4.5-.4", {
      transform: "translate(-.45 -.45)",
      opacity: 0.27,
      strokeWidth: 1,
    })],
    base,
  ),
  home: augmentGlyph(
    BUILTIN_ICON_GLYPHS.home,
    [
      path("m3.7 9.9 8.3-6.5 8.3 6.5", {
        transform: "translate(-.45 -.45)",
        opacity: 0.24,
        strokeWidth: 1,
      }),
    ],
    base,
  ),
  search: augmentGlyph(
    BUILTIN_ICON_GLYPHS.search,
    [
      path("M9.8 4.3a6.3 6.3 0 0 0-4.9 7.9", {
        transform: "translate(-.5 -.5)",
        opacity: 0.25,
        strokeWidth: 1,
      }),
    ],
    base,
  ),
  settings: augmentGlyph(
    BUILTIN_ICON_GLYPHS.settings,
    [
      path("M8.8 4.5 12 3l3.2 1.5", {
        transform: "translate(-.35 -.55)",
        opacity: 0.22,
        strokeWidth: 1,
      }),
    ],
    base,
  ),
  star: augmentGlyph(
    BUILTIN_ICON_GLYPHS.star,
    [path("m12 3.7 2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.7", {
      transform: "translate(-.4 -.4)",
      opacity: 0.24,
      strokeWidth: 1,
    })],
    base,
  ),
  sun: materialGlyph([
    path("M12 7.8a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 1 0 0-8.4Z", { strokeWidth: 1.7 }),
    path("M12 7.5V5m0 14v-2.5M7.5 12H5m14 0h-2.5M8.8 8.8 7 7m10 10-1.8-1.8M8.8 15.2 7 17M17 7l-1.8 1.8", {
      strokeWidth: 1.35,
    }),
    path("M12 6.2a5.8 5.8 0 0 1 4.4 2", {
      transform: "translate(-.4 -.4)",
      opacity: 0.25,
      strokeWidth: 1,
    }),
  ]),
  trash: augmentGlyph(
    BUILTIN_ICON_GLYPHS.trash,
    [path("M5.2 8h13.6M7.2 8.8l.8 12h8l.8-12", {
      transform: "translate(-.45 -.35)",
      opacity: 0.17,
    })],
    base,
  ),
  user: augmentGlyph(
    BUILTIN_ICON_GLYPHS.user,
    [
      path("M12 4.6a3.5 3.5 0 0 0-3.5 3.5", {
        transform: "translate(-.4 -.4)",
        opacity: 0.25,
        strokeWidth: 1,
      }),
    ],
    base,
  ),
} satisfies Partial<Record<IconName, StarIconGlyph>>;

/** 新拟物：柔和收缩轮廓、左上高光与右下低透明暗影。 */
export const NEUMORPHIC_MATERIAL_ICONS = deriveIconFamily(base, overrides);

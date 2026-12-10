import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import type { IconName } from "../../../icon/icon";
import {
  deriveIconFamily,
  materialGlyph,
} from "./material-glyphs";

const path = (d: string, options: Omit<StarIconPath, "d"> = {}): StarIconPath => ({
  d,
  ...options,
});

const base = {
  transform: "rotate(1.5 12 12) scale(.94) translate(.75 .75)",
  strokeWidth: 1.8,
} as const;

const blockStripe = (d: string): StarIconPath =>
  path(d, {
    transform: "translate(.7 -.7)",
    opacity: 0.2,
    strokeWidth: 0.9,
  });

const overrides = {
  activity: materialGlyph([
    path("M2.8 12.4h4.6L10 3.8l4 16.4 3.1-7.8H21"),
    blockStripe("M3.3 11.7h4.5L10.3 3l4 16.4 3.1-7.7H21"),
  ]),
  alert: materialGlyph([
    path("M12 2.9 2.5 19.3h19L12 2.9Z"),
    path("M12 8.5v5.1m0 2.6h.01", { strokeWidth: 2 }),
    path("M12 5.2 5.8 16.8h12.4L12 5.2Z", { opacity: 0.16, strokeWidth: 0.9 }),
  ]),
  "arrow-down": materialGlyph([
    path("M12 4.1v14.7M6.1 13l5.9 5.8 5.9-5.8"),
    path("M9.2 4.1h5.6", { strokeWidth: 2.3 }),
  ]),
  "arrow-left": materialGlyph([
    path("M19.9 12H5.2m5.8-5.9L5.2 12l5.8 5.9"),
    path("M19.9 9.2v5.6", { strokeWidth: 2.3 }),
  ]),
  "arrow-right": materialGlyph([
    path("M4.1 12h14.7m-5.8-5.9L18.8 12l-5.8 5.9"),
    path("M4.1 9.2v5.6", { strokeWidth: 2.3 }),
  ]),
  "arrow-up": materialGlyph([
    path("M12 19.9V5.2m-5.9 5.8L12 5.2l5.9 5.8"),
    path("M9.2 19.9h5.6", { strokeWidth: 2.3 }),
  ]),
  calendar: materialGlyph([
    path("M5.3 5h13.4v14.8H5.3V5Z"),
    path("M8 2.9v4.2m8-4.2v4.2M5.3 9.5h13.4"),
    path("M8.1 12h2.1v2.1H8.1zm5.7 0h2.1v2.1h-2.1z", { strokeWidth: 1.2 }),
  ]),
  check: materialGlyph([
    path("M4.3 12.5 9.2 17.7 19.7 6.3"),
    blockStripe("M4.7 12.1 9.3 17.1 19.2 6.1"),
  ]),
  "check-circle": materialGlyph([
    path("M12 3 18.4 5.6 21 12l-2.6 6.4L12 21l-6.4-2.6L3 12l2.6-6.4L12 3Z"),
    path("m7.8 12.1 2.8 2.7 5.7-5.9"),
  ]),
  clock: materialGlyph([
    path("M12 3 18.4 5.6 21 12l-2.6 6.4L12 21l-6.4-2.6L3 12l2.6-6.4L12 3Z"),
    path("M12 7.1v5.3l3.8 2.2"),
    path("M12 3v2.1m0 13.8V21M3 12h2.1M18.9 12H21", { opacity: 0.35, strokeWidth: 1 }),
  ]),
  close: materialGlyph([
    path("M4.5 6.2 6.2 4.5 12 10.3l5.8-5.8 1.7 1.7-5.8 5.8 5.8 5.8-1.7 1.7-5.8-5.8-5.8 5.8-1.7-1.7 5.8-5.8-5.8-5.8Z"),
  ]),
  heart: materialGlyph([
    path("M3.2 8.2 8.2 3.1l3.8 3.7 3.8-3.7 5 5.1-4.9 9.1-3.9 3.8-3.9-3.8-4.9-9.1Z"),
    path("M8.2 5.2 12 9l3.8-3.8", { opacity: 0.25, strokeWidth: 0.9 }),
  ]),
  home: materialGlyph([
    path("M12 2.8 3.1 10v10.4h6.1v-7h5.6v7h6.1V10L12 2.8Z"),
    path("M3.1 10 12 5.1 20.9 10", { opacity: 0.28, strokeWidth: 0.9 }),
  ]),
  moon: materialGlyph([
    path("M19.8 15.2A8.7 8.7 0 0 1 8.8 4.1 8.8 8.8 0 1 0 19.8 15.2Z"),
    path("M18.3 13.8a6.4 6.4 0 0 1-8.1-8.1", { opacity: 0.25, strokeWidth: 0.9 }),
  ]),
  search: materialGlyph([
    path("M10.8 3.2 16 5.6l2.4 5.2-2.4 5.2-5.2 2.4-5.2-2.4L3.2 10.8l2.4-5.2 5.2-2.4Z"),
    path("m15.8 15.8 5 5", { strokeWidth: 2 }),
  ]),
  settings: materialGlyph([
    path("M9.3 3.1h5.4l.9 3 2.7 1.1 2.8-1.4 2.6 4.6-2.2 2.2v3l2.2 2.2-2.6 4.6-2.8-1.4-2.7 1.1-.9 3H9.3l-.9-3-2.7-1.1-2.8 1.4-2.6-4.6 2.2-2.2v-3L.3 10.4l2.6-4.6 2.8 1.4L8.4 6l.9-2.9Z", {
      transform: "translate(2.4 .3) scale(.8)",
      strokeWidth: 1.8,
    }),
    path("M12 8.8 15.2 12 12 15.2 8.8 12 12 8.8Z"),
  ]),
  star: materialGlyph([
    path("m12 2.8 3.1 6 6.7.9-4.8 4.8 1.1 6.7-6.1-3.2-6.1 3.2 1.1-6.7-4.8-4.8 6.7-.9 3.1-6Z"),
  ]),
  sun: materialGlyph([
    path("M12 7.5 16.5 12 12 16.5 7.5 12 12 7.5Z"),
    path("M12 2.5v3m0 13v3M2.5 12h3m13 0h3M5.3 5.3l2.1 2.1m9.2 9.2 2.1 2.1m0-13.4-2.1 2.1M7.4 16.6l-2.1 2.1"),
  ]),
  user: materialGlyph([
    path("M12 3.2 16.5 7.7 12 12.2 7.5 7.7 12 3.2Z"),
    path("M3.3 21 5.8 14.2 12 13l6.2 1.2L20.7 21H3.3Z"),
  ]),
} satisfies Partial<Record<IconName, StarIconGlyph>>;

/** 几何大胆：直角、斜切、块面端点和锥形视线。 */
export const GEOMETRIC_MATERIAL_ICONS = deriveIconFamily(base, overrides);

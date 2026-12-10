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
  transform: "translate(.85 .85) scale(.92)",
  strokeWidth: 1.45,
} as const;

const stampLine = (d: string): StarIconPath =>
  path(d, {
    transform: "translate(.45 .45)",
    opacity: 0.32,
    strokeWidth: 0.85,
  });

const overrides = {
  activity: materialGlyph([
    path("M2.8 12.1h4.3l2.9-7.7 4.2 15.2 3.1-7.5h3.8"),
    stampLine("M3.1 13h4l2.7-7.1 4.2 15.1 3.1-7.3h3.8"),
  ]),
  alert: materialGlyph([
    path("M12 2.9 2.6 19.2h18.8L12 2.9Z"),
    path("M12 8.7v4.9m0 2.7h.01", { strokeWidth: 1.7 }),
    stampLine("M12.4 3.6 3.2 19.7h17.5"),
  ]),
  "arrow-down": materialGlyph([
    path("M12 4.2v14.9m-6.2-6.3L12 19.1l6.2-6.3"),
    stampLine("M12.4 4.8v13.8m-5.4-5.5 5.4 5.5 5.4-5.5"),
  ]),
  "arrow-left": materialGlyph([
    path("M19.8 12H4.2m6.3-6.2L4.2 12l6.3 6.2"),
    stampLine("M19.2 12.4H5.4m5.5-5.4-5.5 5.4 5.5 5.4"),
  ]),
  "arrow-right": materialGlyph([
    path("M4.2 12h15.6m-6.3-6.2L19.8 12l-6.3 6.2"),
    stampLine("M4.8 12.4h13.8M13.1 7l5.5 5.4-5.5 5.4"),
  ]),
  "arrow-up": materialGlyph([
    path("M12 19.8V4.2m6.2 6.3L12 4.2 5.8 10.5"),
    stampLine("M12.4 19.2V5.4m5.4 5.5-5.4-5.5-5.4 5.5"),
  ]),
  calendar: materialGlyph([
    path("M5.5 4.8h13c1.2 0 2.1.9 2.1 2.1v12.2c0 1.2-.9 2.1-2.1 2.1h-13c-1.2 0-2.1-.9-2.1-2.1V6.9c0-1.2.9-2.1 2.1-2.1Z"),
    path("M7.4 2.8v4.4m9.2-4.4v4.4M3.3 9.8h17.4"),
    stampLine("M5.8 5.3h12.4c1 0 1.7.7 1.7 1.7M3.8 10.3h16.4"),
  ]),
  check: materialGlyph([
    path("m4.6 12.5 4.7 4.6L19.5 6.9"),
    stampLine("m5.3 13.1 4 4 9.8-9.4"),
  ]),
  "check-circle": materialGlyph([
    path("M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z"),
    path("m7.8 12.1 2.8 2.7 5.8-6"),
    stampLine("M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z"),
  ]),
  clock: materialGlyph([
    path("M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z"),
    path("M12 7v5.4l3.7 2.1"),
    stampLine("M12 3.6a8.4 8.4 0 1 0 0 16.8 8.4 8.4 0 1 0 0-16.8Z"),
  ]),
  heart: materialGlyph([
    path("M20.3 5.7a5 5 0 0 0-7.1 0L12 6.9l-1.2-1.2a5 5 0 0 0-7.1 7.1l1.2 1.2L12 21l7.1-7 1.2-1.2a5 5 0 0 0 0-7.1Z"),
    stampLine("M19.8 6.2a4.5 4.5 0 0 0-6.4 0L12 7.5"),
  ]),
  home: materialGlyph([
    path("m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1V10Z"),
    path("M6.4 20V11.1L12 6.8l5.6 4.3V20", { opacity: 0.4, strokeWidth: 0.9 }),
  ]),
  moon: materialGlyph([
    path("M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5 8.5 8.5 0 1 0 20.5 14.3Z"),
    stampLine("M19.8 14.2A7.9 7.9 0 0 1 10 4.3"),
  ]),
  search: materialGlyph([
    path("M10.8 4a6.8 6.8 0 1 0 0 13.6 6.8 6.8 0 1 0 0-13.6Z"),
    path("m16 16 4.5 4.5"),
    stampLine("M10.8 4.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 1 0 0-12.4Z"),
  ]),
  star: materialGlyph([
    path("m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"),
    stampLine("m12 4.1 2.4 5 5.5.8-4 3.9 1 5.5-4.9-2.6-4.9 2.6 1-5.5-4-3.9 5.5-.8 2.4-5Z"),
  ]),
  sun: materialGlyph([
    path("M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z"),
    path("M12 2.2v2.3m0 15v2.3M2.2 12h2.3m15 0h2.3M4.9 4.9l1.7 1.7m10.8 10.8 1.7 1.7m0-14.2-1.7 1.7M6.6 17.4l-1.7 1.7"),
    stampLine("M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7Z"),
  ]),
  user: materialGlyph([
    path("M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z"),
    path("M4.3 21a7.7 7.7 0 0 1 15.4 0"),
    stampLine("M12 4.5A3.5 3.5 0 1 0 12 11.5a3.5 3.5 0 1 0 0-7Z"),
  ]),
} satisfies Partial<Record<IconName, StarIconGlyph>>;

/** 复古怀旧：缩小内框、双线错版、印章式偏移与断开的细线。 */
export const VINTAGE_MATERIAL_ICONS = deriveIconFamily(base, overrides);

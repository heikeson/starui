import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import type { IconName } from "../../../icon/icon";
import { deriveIconFamily, materialGlyph } from "./material-glyphs";

const path = (d: string, options: Omit<StarIconPath, "d"> = {}): StarIconPath => ({
  d,
  ...options,
});

const base = {
  transform: "rotate(-.35 12 12) translate(.25 .35)",
  strokeWidth: 2,
} as const;

const misprint = (d: string): StarIconPath =>
  path(d, {
    transform: "translate(1 1)",
    opacity: 0.28,
    strokeWidth: 1.2,
  });

const overrides = {
  activity: materialGlyph([
    path("M2.8 12.1h4.3l2.9-8.2 4.2 16.2 3.1-7.9h3.9"),
    misprint("M2.8 12.1h4.3l2.9-8.2 4.2 16.2 3.1-7.9h3.9"),
  ]),
  alert: materialGlyph([
    path("M12 2.4 2.1 19.6h19.8L12 2.4Z"),
    path("M12 8.2v5.5m0 2.8h.01", { strokeWidth: 2.6 }),
    misprint("M12 3.4 2.9 19.2h18.2"),
  ]),
  "arrow-down": materialGlyph([
    path("M12 3.9v15.5m-6.5-6.6L12 20l6.5-7.2"),
    misprint("M12 4.3v14.7m-5.8-6 5.8 6.4 5.8-6.4"),
  ]),
  "arrow-left": materialGlyph([
    path("M20.1 12H3.9m7.2-6.5L3.9 12l7.2 6.5"),
    misprint("M19.7 12H5m6-5.8-6.4 5.8L11 17.8"),
  ]),
  "arrow-right": materialGlyph([
    path("M3.9 12h16.2m-7.2-6.5 7.2 6.5-7.2 6.5"),
    misprint("M4.3 12H19m-6-5.8 6.4 5.8L13 17.8"),
  ]),
  "arrow-up": materialGlyph([
    path("M12 20.1V3.9m6.5 7.2L12 3.9 5.5 11.1"),
    misprint("M12 19.7V5m5.8 6-5.8-6.4L6.2 11"),
  ]),
  calendar: materialGlyph([
    path("M5.3 4.8h13.4c1.2 0 2.2 1 2.2 2.2v12.2c0 1.2-1 2.2-2.2 2.2H5.3c-1.2 0-2.2-1-2.2-2.2V7c0-1.2 1-2.2 2.2-2.2Z"),
    path("M7.2 2.6v4.7m9.6-4.7v4.7M3.1 9.8h17.8"),
    misprint("M5.5 5.2h13c1 0 1.8.8 1.8 1.8M3.6 10.2h17"),
  ]),
  check: materialGlyph([
    path("m4.1 12.3 4.8 4.9L19.9 6.1"),
    misprint("m4.8 12.8 4.1 4.1 9.9-10.2"),
  ]),
  "check-circle": materialGlyph([
    path("M12 2.7c5.3.2 9.4 4.5 9.1 9.8-.3 4.8-4.2 8.7-9.1 8.8-5.2.1-9.5-4.1-9.1-9.4.4-4.8 4.3-8.8 9.1-9.2Z"),
    path("m7.7 12 2.8 2.8 6-6.1"),
    misprint("M12 3.2a8.7 8.7 0 1 0 0 17.4 8.7 8.7 0 1 0 0-17.4Z"),
  ]),
  clock: materialGlyph([
    path("M12 2.8c5.2-.1 9.4 4 9.2 9.2-.2 4.9-4 8.8-8.9 9.1-5.2.3-9.6-3.9-9.4-9.1.1-4.9 4.1-8.9 9.1-9.2Z"),
    path("M12 6.8v5.5l4 2.2", { strokeWidth: 2.4 }),
    misprint("M12 3.4a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17Z"),
  ]),
  close: materialGlyph([
    path("M5.2 5.1 18.9 18.8M18.8 5.2 5.1 18.9", { strokeWidth: 2.4 }),
    misprint("m6 6 12.3 12.3M18.3 5.7 5.7 18.3"),
  ]),
  copy: materialGlyph([
    path("M8.3 7.4h10c1 0 1.8.8 1.8 1.8v10c0 1-.8 1.8-1.8 1.8h-10c-1 0-1.8-.8-1.8-1.8v-10c0-1 .8-1.8 1.8-1.8Z"),
    path("M16.2 7.4V5.8c0-1-.8-1.8-1.8-1.8H5.8c-1 0-1.8.8-1.8 1.8v9.3c0 1 .8 1.8 1.8 1.8h.7"),
    misprint("M8.5 8h9.5c.7 0 1.2.5 1.2 1.2M16.1 8V5.9c0-.7-.5-1.2-1.2-1.2H6.4"),
  ]),
  heart: materialGlyph([
    path("M20.5 5.5c-2-2-5.2-2-7.2 0l-1.2 1.2-1.3-1.2c-2-2-5.2-2-7.2 0-2 2-2 5.2 0 7.2l1.3 1.2 7.2 7.2 7.2-7.2 1.2-1.2c2-2 2-5.2 0-7.2Z"),
    misprint("M19.8 6.1a4.5 4.5 0 0 0-6.4 0L12 7.5"),
  ]),
  home: materialGlyph([
    path("M2.7 10.1 12 2.5l9.3 7.6v10c0 .8-.6 1.4-1.4 1.4h-5.2v-7.2H9.3v7.2H4.1c-.8 0-1.4-.6-1.4-1.4v-10Z"),
    misprint("m3.7 9.9 8.3-6.5 8.3 6.5"),
  ]),
  moon: materialGlyph([
    path("M20.8 14.5A8.8 8.8 0 0 1 9.3 3.2 8.8 8.8 0 1 0 20.8 14.5Z"),
    misprint("M20 14.4A8.2 8.2 0 0 1 9.8 3.9"),
  ]),
  search: materialGlyph([
    path("M10.8 3.8c4.1-.2 7.5 3 7.7 7.1.2 3.8-2.7 7.1-6.5 7.5-4.1.5-7.8-2.6-8.1-6.7-.3-4 2.9-7.5 6.9-7.9Z"),
    path("m16.2 16.1 4.5 4.6", { strokeWidth: 2.7 }),
    misprint("M10.8 4.4a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 1 0 0-12.4Z"),
  ]),
  sparkles: materialGlyph([
    path("M12.2 2.5c.6 0 1 .4 1.2 1 .8 3.4 1.8 4.8 5.1 5.6.6.1 1 .6.9 1.2-.1.6-.5 1-1.1 1.1-3.3.7-4.4 2-5.1 5.4-.1.6-.6 1-1.2 1s-1.1-.4-1.2-1c-.7-3.4-1.9-4.7-5.2-5.5-.6-.1-1-.5-1-1.1 0-.6.4-1.1 1-1.3 3.3-.8 4.5-2.1 5.2-5.5.1-.5.6-.9 1.2-.9Z"),
    path("M19.1 14c.5 0 .9.3 1 .8.3 1.8.9 2.4 2.5 3 .5.2.7.6.6 1.1-.1.5-.5.8-1 .8-1.7.3-2.4.9-2.8 2.6-.1.5-.5.9-1 .9s-.9-.4-1-.9c-.3-1.7-.9-2.3-2.6-2.7-.5-.1-.8-.5-.8-1 0-.5.4-.9.9-1.1 1.6-.5 2.2-1.2 2.5-2.9.1-.4.6-.6 1.2-.6Z"),
    misprint("M12 3.1c.6 2.9 1.6 4.3 4.6 5.1-3 .8-4 2.1-4.6 5-.6-2.9-1.6-4.3-4.6-5 3-.8 4-2.2 4.6-5.1Z"),
  ]),
  star: materialGlyph([
    path("m12 2.8 3 5.9 6.5.9-4.7 4.6 1.1 6.5-5.9-3.1-5.9 3.1 1.1-6.5-4.7-4.6 6.5-.9 3-5.9Z"),
    misprint("m12 3.8 2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8 2.5-5Z"),
  ]),
  sun: materialGlyph([
    path("M12 7.6c2.5-.1 4.6 1.8 4.7 4.3.1 2.5-1.8 4.6-4.3 4.7-2.5.1-4.6-1.8-4.7-4.3-.1-2.5 1.8-4.6 4.3-4.7Z"),
    path("M12 2.4v2.6m0 14v2.6M2.4 12h2.6m14 0h2.6M4.9 4.9l1.9 1.9m10.4 10.4 1.9 1.9m0-14.2-1.9 1.9M6.8 17.2l-1.9 1.9", { strokeWidth: 2.2 }),
    misprint("M12 3.2v2.5m0 12.6v2.5M3.2 12h2.5m12.6 0h2.5"),
  ]),
  user: materialGlyph([
    path("M12 3.6c2.9-.2 5.2 2.1 5.3 5 .1 2.7-2 5-4.7 5.3-2.9.3-5.4-1.9-5.6-4.8-.2-2.8 2-5.3 5-5.5Z"),
    path("M3.6 21c.1-4.6 3.8-8.2 8.4-8.3 4.7-.1 8.5 3.6 8.7 8.3"),
    misprint("M12 4.3A4.1 4.1 0 1 0 12 12.5 4.1 4.1 0 1 0 12 4.3Z"),
  ]),
} satisfies Partial<Record<IconName, StarIconGlyph>>;

/** 漫画：粗墨线、略微歪斜的轮廓、错印叠线和硬朗圆角。 */
export const COMIC_MATERIAL_ICONS = deriveIconFamily(base, overrides);

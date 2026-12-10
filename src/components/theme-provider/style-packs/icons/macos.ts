import type { IconName } from "../../../icon/icon";
import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import { deriveIconFamily, materialGlyph } from "./material-glyphs";

const p = (
  d: string,
  options: Omit<StarIconPath, "d"> = {},
): StarIconPath => ({ d, ...options });

const systemArrow = (d: string): StarIconGlyph =>
  materialGlyph([p(d), p("M4 4h.01M20 20h.01", { opacity: 0.24 })]);

/** macOS：系统式细线、统一圆角与紧凑光学尺寸。 */
export const MACOS_MATERIAL_ICONS: Record<IconName, StarIconGlyph> = deriveIconFamily(
  { transform: "translate(1.2 1.2) scale(.9)", strokeWidth: 1.55 },
  {
    activity: materialGlyph([
      p("M3.8 12h4.3l2.7-7.2 4 14.4 2.7-7.2h3.7"),
    ]),
    alert: materialGlyph([
      p("M12 3.5 2.8 19.4h18.4L12 3.5Z"),
      p("M12 9v4.3"),
      p("M12 16.2h.01", { strokeWidth: 1.9, stroke: "currentColor" }),
    ]),
    "arrow-down": systemArrow("M12 4.8v14.4m-6-6 6 6 6-6"),
    "arrow-left": systemArrow("M19.2 12H4.8m6 6-6-6 6-6"),
    "arrow-right": systemArrow("M4.8 12h14.4m-6-6 6 6-6 6"),
    "arrow-up": systemArrow("M12 19.2V4.8m6 6-6-6-6 6"),
    calendar: materialGlyph([
      p("M5.5 5.2h13a1.8 1.8 0 0 1 1.8 1.8v11.8a1.8 1.8 0 0 1-1.8 1.8h-13a1.8 1.8 0 0 1-1.8-1.8V7a1.8 1.8 0 0 1 1.8-1.8Z"),
      p("M7.8 3.2v4m8.4-4v4M3.7 10h16.6"),
    ]),
    check: materialGlyph([p("m5.2 12.4 4.4 4.4 9.2-9.6")]),
    "check-circle": materialGlyph([
      p("M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2Z"),
      p("m7.8 12 2.7 2.7 5.7-5.8"),
    ]),
    clock: materialGlyph([
      p("M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2Z"),
      p("M12 7v5.4l3.5 2"),
    ]),
    heart: materialGlyph([
      p("M20.1 5.9c-2-2-5.2-2-7.2 0L12 6.8l-.9-.9c-2-2-5.2-2-7.2 0s-2 5.2 0 7.2L12 21l8.1-7.9c2-2 2-5.2 0-7.2Z"),
    ]),
    home: materialGlyph([
      p("m3.4 10.2 8.6-6.7 8.6 6.7v9.3h-5.4v-6.7H8.8v6.7H3.4v-9.3Z"),
    ]),
    info: materialGlyph([
      p("M12 3.4a8.6 8.6 0 1 0 0 17.2 8.6 8.6 0 1 0 0-17.2Z"),
      p("M12 10.6v5.2"),
      p("M12 7.2h.01", { strokeWidth: 1.9 }),
    ]),
    moon: materialGlyph([
      p("M20.3 14.5A8.3 8.3 0 0 1 9.5 3.7a8.6 8.6 0 1 0 10.8 10.8Z"),
    ]),
    search: materialGlyph([
      p("M10.7 4.1a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 1 0 0-13.2Z"),
      p("m15.4 15.4 4.1 4.1"),
    ]),
    sparkles: materialGlyph([
      p("m12 3.6 1.6 6 6 1.6-6 1.6-1.6 6-1.6-6-6-1.6 6-1.6 1.6-6Z"),
      p("m18.7 15 .6 2.1 2.1.6-2.1.6-.6 2.1-.6-2.1-2.1-.6 2.1-.6.6-2.1Z"),
    ]),
    star: materialGlyph([
      p("m12 3.2 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9L6.6 20l1-6.1-4.4-4.3 6.1-.9 2.7-5.5Z"),
    ]),
    user: materialGlyph([
      p("M12 4.1a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 1 0 0-7.6Z"),
      p("M4.5 20.2a7.5 7.5 0 0 1 15 0"),
    ]),
    warning: materialGlyph([
      p("M12 3.5 2.8 19.4h18.4L12 3.5Z"),
      p("M12 9v4.3"),
      p("M12 16.2h.01", { strokeWidth: 1.9 }),
    ]),
  },
);

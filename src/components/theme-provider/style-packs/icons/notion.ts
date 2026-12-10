import type { IconName } from "../../../icon/icon";
import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import { deriveIconFamily, materialGlyph } from "./material-glyphs";

const p = (
  d: string,
  options: Omit<StarIconPath, "d"> = {},
): StarIconPath => ({ d, ...options });

const notionArrow = (d: string): StarIconGlyph =>
  materialGlyph([
    p(d),
    p("M6 6h.01M18 18h.01", { opacity: 0.28 }),
  ]);

/** Notion：紧凑细线、纸面小记号和克制留白。 */
export const NOTION_MATERIAL_ICONS: Record<IconName, StarIconGlyph> = deriveIconFamily(
  { transform: "translate(1 1) scale(.92)", strokeWidth: 1.35 },
  {
    activity: materialGlyph([
      p("M4 12h3.2l2.5-6.3 4.1 12.6 2.8-6.3H20"),
      p("M4 15.2h3.4", { opacity: 0.3 }),
    ]),
    alert: materialGlyph([
      p("M12 3.8 3.8 19h16.4L12 3.8Z"),
      p("M12 8.8v4.4"),
      p("M12 16.2h.01", { strokeWidth: 1.8 }),
    ]),
    "arrow-down": notionArrow("M12 5v14m-5.5-5.5 5.5 5.5 5.5-5.5"),
    "arrow-left": notionArrow("M19 12H5m5.5 5.5L5 12l5.5-5.5"),
    "arrow-right": notionArrow("M5 12h14m-5.5-5.5L19 12l-5.5 5.5"),
    "arrow-up": notionArrow("M12 19V5m5.5 5.5L12 5l-5.5 5.5"),
    calendar: materialGlyph([
      p("M5.2 5.2h13.6v13.6H5.2z"),
      p("M5.2 9.5h13.6M8.4 3.4v3.2m7.2-3.2v3.2"),
      p("M8 12h.01m4 0h.01m4 0h.01M8 15h.01m4 0h.01", { opacity: 0.3 }),
    ]),
    check: materialGlyph([
      p("m5.6 12.2 4.1 4.1 8.7-9"),
      p("M5.8 16.8h2.1", { opacity: 0.28 }),
    ]),
    "check-circle": materialGlyph([
      p("M12 3.8a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 1 0 0-16.4Z"),
      p("m8.3 12 2.3 2.3 5.1-5.1"),
    ]),
    clock: materialGlyph([
      p("M12 3.8a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 1 0 0-16.4Z"),
      p("M12 7.2v5.1l3.3 1.9"),
      p("M8 6.2h.01", { opacity: 0.3 }),
    ]),
    heart: materialGlyph([
      p("M19.8 6.2c-2-2-5-2-7 0L12 7l-.8-.8c-2-2-5-2-7 0s-2 5 0 7L12 21l7.8-7.8c2-2 2-5 0-7Z"),
    ]),
    home: materialGlyph([
      p("M3.6 10.2 12 3.6l8.4 6.6v9.2H14v-6.5h-4v6.5H3.6v-9.2Z"),
      p("M6 12.2h2", { opacity: 0.28 }),
    ]),
    info: materialGlyph([
      p("M12 3.8a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 1 0 0-16.4Z"),
      p("M12 10v5.2"),
      p("M12 7.2h.01", { strokeWidth: 1.8 }),
    ]),
    moon: materialGlyph([
      p("M19.7 14.4A7.8 7.8 0 0 1 9.6 4.4a8 8 0 1 0 10.1 10Z"),
      p("M7 7.5h.01", { opacity: 0.3 }),
    ]),
    search: materialGlyph([
      p("M10.5 4.2a6.3 6.3 0 1 0 0 12.6 6.3 6.3 0 1 0 0-12.6Z"),
      p("m15 15 4.2 4.2"),
    ]),
    sparkles: materialGlyph([
      p("M12 4.2v15.6M4.2 12h15.6M6.6 6.6l10.8 10.8M17.4 6.6 6.6 17.4"),
      p("M12 9.6v4.8M9.6 12h4.8"),
    ]),
    star: materialGlyph([
      p("m12 4 2.4 5.1 5.6.8-4 3.9.9 5.5-4.9-2.7-4.9 2.7.9-5.5-4-3.9 5.6-.8L12 4Z"),
    ]),
    user: materialGlyph([
      p("M12 4.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 1 0 0-7.2Z"),
      p("M4.8 20.2a7.2 7.2 0 0 1 14.4 0"),
    ]),
    warning: materialGlyph([
      p("M12 3.8 3.8 19h16.4L12 3.8Z"),
      p("M12 8.8v4.4"),
      p("M12 16.2h.01", { strokeWidth: 1.8 }),
    ]),
  },
);

import { defineStylePack } from "../style-pack";
import { LINE_MATERIAL_ICONS } from "./icons/line";

/** 素面：保留描边与层次背景，去掉卡片 / 浮层投影。 */
export const plainStylePack = defineStylePack({
  id: "plain",
  iconStyle: "line",
  icons: LINE_MATERIAL_ICONS,
  label: "素面",
  description: "去掉投影，只留描边与层次",
  builtin: true,
  tone: "both",
  transition: { effect: "crossfade", duration: 220 },
  design: {
    shadows: {
      raise: "none",
      card: "none",
      pop: "none",
      float: "0 18px 38px -24px rgb(0 0 0 / 0.22)",
    },
  },
  css: `
:where([data-star-surface="plain"]) [data-star-card],
:where([data-star-surface="plain"]) [data-star-popover],
:where([data-star-surface="plain"]) [data-star-dialog-panel],
:where([data-star-surface="plain"]) [data-star-picker-panel],
:where([data-star-surface="plain"]) [data-star-context-menu],
:where([data-star-surface="plain"]) [data-star-toast],
:where([data-star-surface="plain"]) [data-star-accordion][data-variant="bordered"],
:where([data-star-surface="plain"]) [data-star-table],
[data-star-card][data-star-surface="plain"] {
  box-shadow: none;
}
`,
});

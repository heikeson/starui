import { defineStylePack } from "../style-pack";
import { LINE_MATERIAL_ICONS } from "./icons/line";

/** 素面：保留描边与层次背景，去掉卡片 / 浮层投影。 */
export const plainStylePack = defineStylePack({
  id: "plain",
  iconStyle: "line",
  icons: LINE_MATERIAL_ICONS,
  label: "素面",
  labelEn: "Plain",
  description: "去掉投影，只留描边与层次",
  descriptionEn: "Removes shadows, keeps borders and layered backgrounds",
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

/* 悬浮：只动描边，不引入投影，与「去投影只留描边」的设计一致 */
:where([data-star-surface="plain"]) [data-star-card],
[data-star-card][data-star-surface="plain"] {
  transition:
    border-color 150ms var(--star-ease-standard),
    background-color 150ms var(--star-ease-standard);
}

:where([data-star-surface="plain"]) [data-star-card]:hover,
[data-star-card][data-star-surface="plain"]:hover {
  border-color: var(--star-border-strong);
}
`,
});

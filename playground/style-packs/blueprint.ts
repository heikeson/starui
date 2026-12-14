import { defineStylePack } from "@heikeson/starui";

/**
 * 预览站的自定义样式包示例。
 * 它不在内置列表里，通过 StylePackProvider 的 register / unregister 增删。
 */
export const blueprintStylePack = defineStylePack({
  id: "blueprint",
  label: "蓝图",
  labelEn: "Blueprint",
  description: "自定义示例 · 工程网格",
  descriptionEn: "Custom example · engineering grid",
  transition: { effect: "reveal", duration: 360, easing: "linear" },
  css: `
:where([data-star-surface="blueprint"]) {
  --star-radius-sm: 2px;
  --star-radius-md: 3px;
  --star-radius-lg: 4px;
  --star-shadow-card: 4px 4px 0 -1px color-mix(in srgb, var(--star-info) 26%, transparent);
  --star-shadow-pop: 6px 6px 0 -1px color-mix(in srgb, var(--star-info) 30%, transparent);
}

html[data-star-surface-transition="replace"][data-star-surface-to="blueprint"]
  ::view-transition-new(root) {
  animation-name: star-blueprint-surface-scan;
}

@keyframes star-blueprint-surface-scan {
  from {
    clip-path: inset(0 0 100% 0);
  }
  55% {
    clip-path: inset(0 0 35% 0);
  }
  to {
    clip-path: inset(0);
  }
}

:where([data-star-surface="blueprint"]) [data-star-card] {
  border: 1px dashed color-mix(in srgb, var(--star-info) 58%, var(--star-border));
  background-color: color-mix(in srgb, var(--star-surface) 90%, var(--star-info-soft));
  background-image:
    linear-gradient(
      color-mix(in srgb, var(--star-info) 12%, transparent) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      color-mix(in srgb, var(--star-info) 12%, transparent) 1px,
      transparent 1px
    );
  background-size: 16px 16px;
  box-shadow:
    inset 0 0 0 3px color-mix(in srgb, var(--star-surface) 70%, transparent),
    4px 4px 0 -1px color-mix(in srgb, var(--star-info) 24%, transparent);
}

:where([data-star-surface="blueprint"])
  [data-star-button]:not([data-type="text"]):not([data-type="link"]) {
  border-radius: 2px;
  border-color: color-mix(in srgb, var(--star-info) 55%, var(--star-border-strong));
  box-shadow: 2px 2px 0 -1px color-mix(in srgb, var(--star-info) 35%, transparent);
}

:where([data-star-surface="blueprint"]) [data-star-input],
:where([data-star-surface="blueprint"]) [data-star-select] [role="combobox"] {
  border-radius: 2px;
  border-color: color-mix(in srgb, var(--star-info) 48%, var(--star-border-strong));
}

:where([data-star-surface="blueprint"]) [data-star-tag][data-shape="rect"] {
  border-radius: 1px;
  border-color: color-mix(in srgb, var(--star-info) 45%, transparent);
}

:where([data-star-surface="blueprint"]) [data-star-table-scroll] {
  border: 1px dashed color-mix(in srgb, var(--star-info) 55%, var(--star-border));
  border-radius: 3px;
}
`,
});

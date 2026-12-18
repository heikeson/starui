import type { MusicPlayerSize, MusicPlayerVariant } from "./music-player";

/** 根节点基础外观（按样式） */
export const ROOT_VARIANT: Record<MusicPlayerVariant, string> = {
  default:
    "w-full max-w-xl rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
  compact:
    "w-full max-w-2xl rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
  vinyl:
    "w-full max-w-md rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
  card: "w-full max-w-sm rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
  pill: "inline-flex w-auto max-w-full flex-col items-start gap-2",
};

export const PAD: Record<MusicPlayerSize, string> = {
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};

export const COMPACT_PAD: Record<MusicPlayerSize, string> = {
  sm: "px-3 py-2",
  md: "px-4 py-3",
  lg: "px-5 py-4",
};

export const TITLE_SIZE: Record<MusicPlayerSize, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

export const COVER_SIZE: Record<MusicPlayerSize, string> = {
  sm: "size-12",
  md: "size-16",
  lg: "size-20",
};

export const COMPACT_COVER_SIZE: Record<MusicPlayerSize, string> = {
  sm: "size-9",
  md: "size-10",
  lg: "size-12",
};

export const DISC_SIZE: Record<MusicPlayerSize, number> = {
  sm: 128,
  md: 168,
  lg: 208,
};

export const CONTROL_BOX: Record<MusicPlayerSize, number> = { sm: 28, md: 32, lg: 36 };
export const PLAY_BOX: Record<MusicPlayerSize, number> = { sm: 34, md: 40, lg: 46 };
export const COMPACT_CONTROL_BOX: Record<MusicPlayerSize, number> = { sm: 26, md: 28, lg: 32 };
export const COMPACT_PLAY_BOX: Record<MusicPlayerSize, number> = { sm: 28, md: 32, lg: 36 };
export const PILL_COVER_SIZE: Record<MusicPlayerSize, string> = {
  sm: "size-8",
  md: "size-9",
  lg: "size-10",
};
export const PILL_CONTROL_BOX: Record<MusicPlayerSize, number> = { sm: 28, md: 30, lg: 32 };

/** 激活态切换按钮：用主色软底区分循环 / 随机 / 列表展开 */
export const ACTIVE_TOGGLE_CLASS =
  "border-[var(--star-primary)] bg-[var(--star-primary-soft)] text-[var(--star-primary)] hover:bg-[var(--star-primary-soft)] hover:text-[var(--star-primary)]";

/** 胶囊展开态里的浅色图标按钮 */
export const PILL_BUTTON_CLASS =
  "text-[var(--star-primary-fg)] hover:bg-[var(--star-primary-fg)]/15 hover:text-[var(--star-primary-fg)] active:bg-[var(--star-primary-fg)]/25";

/** 黑胶唱片底色：同心沟槽用中性高光 / 投影令牌叠出，不写死黑白 */
export const VINYL_BACKGROUND =
  "radial-gradient(circle at 50% 50%, rgb(var(--star-sheen-rgb) / 0.18) 0 10%, transparent 11%), repeating-radial-gradient(circle at 50% 50%, rgb(var(--star-shade-rgb) / 0.94) 0 2px, rgb(var(--star-shade-rgb) / 0.82) 3px 5px, rgb(var(--star-shade-rgb) / 0.94) 6px 8px)";
"use client";

import { cn } from "../../lib/cn";

/** 字形通用属性 */
interface GlyphProps {
  className?: string;
}

/** 播放三角 */
export function PlayGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8.6 5.5v13a.6.6 0 0 0 .92.5l9.3-6.5a.6.6 0 0 0 0-1l-9.3-6.5a.6.6 0 0 0-.92.5Z" />
    </svg>
  );
}

/** 暂停双条 */
export function PauseGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <rect x="6.5" y="5" width="4" height="14" rx="1.2" />
      <rect x="13.5" y="5" width="4" height="14" rx="1.2" />
    </svg>
  );
}

/** 上一首 */
export function PrevGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 6v12" />
      <path
        d="M18.3 6.4v11.2a.5.5 0 0 1-.78.42l-8.4-5.6a.5.5 0 0 1 0-.84l8.4-5.6a.5.5 0 0 1 .78.42Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/** 下一首 */
export function NextGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M17 6v12" />
      <path
        d="M5.7 6.4v11.2a.5.5 0 0 0 .78.42l8.4-5.6a.5.5 0 0 0 0-.84l-8.4-5.6a.5.5 0 0 0-.78.42Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/** 音符（封面回退与空态） */
export function MusicGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 17.5V6.2l10-2v11.3" />
      <ellipse cx="6.5" cy="17.5" rx="2.5" ry="2.2" />
      <ellipse cx="16.5" cy="15.5" rx="2.5" ry="2.2" />
    </svg>
  );
}

/** 音量 */
export function VolumeGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 9.5h3.3L12 5.6v12.8L7.3 14.5H4a.8.8 0 0 1-.8-.8v-3.4a.8.8 0 0 1 .8-.8Z"
        fill="currentColor"
        stroke="none"
      />
      <path d="M15.3 9a4.3 4.3 0 0 1 0 6" />
      <path d="M18 6.4a7.8 7.8 0 0 1 0 11.2" />
    </svg>
  );
}

/** 静音 */
export function MuteGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 9.5h3.3L12 5.6v12.8L7.3 14.5H4a.8.8 0 0 1-.8-.8v-3.4a.8.8 0 0 1 .8-.8Z"
        fill="currentColor"
        stroke="none"
      />
      <path d="m15.5 9.5 4.5 5M20 9.5l-4.5 5" />
    </svg>
  );
}

/** 随机播放 */
export function ShuffleGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 7h3.2c4.3 0 5.3 10 9.6 10H20" />
      <path d="m17.5 14 2.5 3-2.5 3" />
      <path d="M4 17h3.2c1.3 0 2.3-.6 3.1-1.4" />
      <path d="M13.6 8.4c.9-.9 1.9-1.4 3.2-1.4H20" />
      <path d="m17.5 4 2.5 3-2.5 3" />
    </svg>
  );
}

/** 列表循环 */
export function LoopGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m17 2.5 3.5 3.5L17 9.5" />
      <path d="M3.5 11V9.2A3.2 3.2 0 0 1 6.7 6h13.8" />
      <path d="m7 21.5-3.5-3.5L7 14.5" />
      <path d="M20.5 13v1.8a3.2 3.2 0 0 1-3.2 3.2H3.5" />
    </svg>
  );
}

/** 单曲循环 */
export function LoopOneGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m17 2.5 3.5 3.5L17 9.5" />
      <path d="M3.5 11V9.2A3.2 3.2 0 0 1 6.7 6h13.8" />
      <path d="m7 21.5-3.5-3.5L7 14.5" />
      <path d="M20.5 13v1.8a3.2 3.2 0 0 1-3.2 3.2H3.5" />
      <path d="M11.2 10.6 12.7 9.5v5" />
    </svg>
  );
}

/** 播放列表 */
export function QueueGlyph({ className }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 6h12M4 12h12M4 18h7" />
      <path d="m16 13.5 4.5 2.8-4.5 2.8Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** 播放中的均衡器条 */
export function Equalizer({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-star-music-player-eq=""
      className={cn("shrink-0", className)}
    >
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

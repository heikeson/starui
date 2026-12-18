/** 音乐播放器内部纯函数工具 */

/** 封面配色（按曲目 id 稳定取色，不写死色值） */
export const COVER_TONES = [
  "bg-[var(--star-primary-soft)] text-[var(--star-primary)]",
  "bg-[var(--star-info-soft)] text-[var(--star-info)]",
  "bg-[var(--star-success-soft)] text-[var(--star-success)]",
  "bg-[var(--star-warning-soft)] text-[var(--star-warning)]",
  "bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
] as const;

/** 字符串 → 非负整数，用于稳定挑选封面配色 */
export function hashString(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
}

/** 秒 → m:ss */
export function formatClock(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const minutes = Math.floor(safe / 60);
  const remainder = safe % 60;
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

/** 当前曲目下标与随机下一首 */
export function randomOtherIndex(current: number, total: number): number {
  if (total <= 1) return 0;
  const offset = 1 + Math.floor(Math.random() * (total - 1));
  return (current + offset) % total;
}

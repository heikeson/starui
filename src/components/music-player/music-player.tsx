/**
 * @file 音乐播放器
 * @description 五种样式的音频播放器：标准、紧凑、黑胶、歌单卡片与悬浮胶囊。曲目、播放、进度、音量、
 *              静音、循环、随机与播放列表都支持受控 / 非受控；传了 `src` 使用真实 `<audio>`，
 *              不传时按 `duration` 模拟推进进度。进度与音量滑条支持指针拖拽与键盘操作。
 *              悬浮胶囊可展开 / 收起，另带曲目切换、列表展开等细节动效。
 * @created 2026-12-17
 * @updated 2026-12-17
 */
"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { clamp } from "../../lib/math";
import { IconButton } from "../icon-button";
import { ScrollArea } from "../scroll-area";

/** 曲目信息 */
export interface MusicTrack {
  /** 唯一标识 */
  id: string;
  /** 曲名 */
  title: string;
  /** 歌手 / 作者 */
  artist?: string;
  /** 专辑名 */
  album?: string;
  /** 封面图片地址；不传或加载失败时显示令牌配色的音符封面 */
  cover?: string;
  /** 音频地址；传了就用真实 audio 播放，不传则按 duration 模拟推进 */
  src?: string;
  /** 时长（秒）；没有真实音频时用来计算进度与自动切歌 */
  duration?: number;
}

/**
 * 播放器样式。
 * - `default`：封面 + 标题 + 进度 + 完整控制条，播放列表可折叠
 * - `compact`：单行播放条，只留上一首 / 播放 / 下一首与细进度
 * - `vinyl`：黑胶唱片随播放旋转，唱臂落下，标题居中
 * - `card`：大封面 + 常驻曲目列表，适合侧栏或歌单页
 * - `pill`：悬浮胶囊，点击胶囊控制收起 / 展开；收起时只显示封面与曲名，展开后显示三点动效与传输控制
 */
export type MusicPlayerVariant = "default" | "compact" | "vinyl" | "card" | "pill";

/** 播放器尺寸 */
export type MusicPlayerSize = "sm" | "md" | "lg";

/** 循环模式：关闭 / 列表循环 / 单曲循环 */
export type MusicPlayerLoop = "off" | "all" | "one";

/** 音乐播放器属性 */
export interface MusicPlayerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "onVolumeChange"> {
  /** 曲目列表；为空时渲染空态 */
  tracks: MusicTrack[];
  /** 播放器样式，默认 default */
  variant?: MusicPlayerVariant;
  /** 尺寸，默认 md */
  size?: MusicPlayerSize;
  /** 受控当前曲目下标 */
  index?: number;
  /** 非受控初始曲目下标，默认 0 */
  defaultIndex?: number;
  /** 当前曲目变化回调 */
  onIndexChange?: (index: number, track: MusicTrack) => void;
  /** 受控播放状态 */
  playing?: boolean;
  /** 非受控初始播放状态，默认 false */
  defaultPlaying?: boolean;
  /** 播放状态变化回调 */
  onPlayingChange?: (playing: boolean) => void;
  /**
   * 受控播放进度（秒）。传入后组件不再自动推进，只反映外部进度；
   * 不传时无 `src` 曲目会按 `duration` 自动模拟推进。
   */
  progress?: number;
  /** 非受控初始进度（秒），默认 0 */
  defaultProgress?: number;
  /** 进度变化回调（拖动、模拟推进与音频时间更新都会触发） */
  onProgressChange?: (seconds: number) => void;
  /** 受控音量（0 ~ 1） */
  volume?: number;
  /** 非受控初始音量，默认 0.8 */
  defaultVolume?: number;
  /** 音量变化回调 */
  onVolumeChange?: (volume: number) => void;
  /** 受控静音状态 */
  muted?: boolean;
  /** 非受控初始静音状态，默认 false */
  defaultMuted?: boolean;
  /** 静音状态变化回调 */
  onMutedChange?: (muted: boolean) => void;
  /** 受控循环模式，默认 off */
  loop?: MusicPlayerLoop;
  /** 非受控初始循环模式，默认 off */
  defaultLoop?: MusicPlayerLoop;
  /** 循环模式变化回调 */
  onLoopChange?: (loop: MusicPlayerLoop) => void;
  /** 受控随机播放 */
  shuffle?: boolean;
  /** 非受控初始随机播放，默认 false */
  defaultShuffle?: boolean;
  /** 随机播放变化回调 */
  onShuffleChange?: (shuffle: boolean) => void;
  /** 受控播放列表展开状态 */
  playlistOpen?: boolean;
  /** 非受控初始播放列表展开状态；card 默认展开，其余默认收起 */
  defaultPlaylistOpen?: boolean;
  /** 播放列表展开状态变化回调 */
  onPlaylistOpenChange?: (open: boolean) => void;
  /** 是否显示播放列表入口与列表，默认 true；compact 与 pill 不显示 */
  showPlaylist?: boolean;
  /** 受控展开态，仅 pill 样式生效 */
  expanded?: boolean;
  /** 非受控初始展开态，默认 false；仅 pill 样式生效 */
  defaultExpanded?: boolean;
  /** 展开态变化回调，仅 pill 样式生效 */
  onExpandedChange?: (expanded: boolean) => void;
  /** 是否播放旋转、均衡器等动效，默认 true；系统减弱动效时自动关闭 */
  animated?: boolean;
  /** 空列表文案，默认「播放列表为空」 */
  emptyText?: string;
  /** 区域无障碍名称，默认「音乐播放器」 */
  label?: string;
  /** 额外类名 */
  className?: string;
  /** 追加到根节点的内联样式 */
  style?: CSSProperties;
}

/** 字形通用属性 */
interface GlyphProps {
  className?: string;
}

/** 播放三角 */
function PlayGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8.6 5.5v13a.6.6 0 0 0 .92.5l9.3-6.5a.6.6 0 0 0 0-1l-9.3-6.5a.6.6 0 0 0-.92.5Z" />
    </svg>
  );
}

/** 暂停双条 */
function PauseGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <rect x="6.5" y="5" width="4" height="14" rx="1.2" />
      <rect x="13.5" y="5" width="4" height="14" rx="1.2" />
    </svg>
  );
}

/** 上一首 */
function PrevGlyph({ className }: GlyphProps) {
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
function NextGlyph({ className }: GlyphProps) {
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
function MusicGlyph({ className }: GlyphProps) {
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
function VolumeGlyph({ className }: GlyphProps) {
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
function MuteGlyph({ className }: GlyphProps) {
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
function ShuffleGlyph({ className }: GlyphProps) {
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
function LoopGlyph({ className }: GlyphProps) {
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
function LoopOneGlyph({ className }: GlyphProps) {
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
function QueueGlyph({ className }: GlyphProps) {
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
function Equalizer({ className }: { className?: string }) {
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

/** 封面配色（按曲目 id 稳定取色，不写死色值） */
const COVER_TONES = [
  "bg-[var(--star-primary-soft)] text-[var(--star-primary)]",
  "bg-[var(--star-info-soft)] text-[var(--star-info)]",
  "bg-[var(--star-success-soft)] text-[var(--star-success)]",
  "bg-[var(--star-warning-soft)] text-[var(--star-warning)]",
  "bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
] as const;

/** 字符串 → 非负整数，用于稳定挑选封面配色 */
function hashString(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
}

/** 秒 → m:ss */
function formatClock(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const minutes = Math.floor(safe / 60);
  const remainder = safe % 60;
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

/** 当前曲目下标与随机下一首 */
function randomOtherIndex(current: number, total: number): number {
  if (total <= 1) return 0;
  const offset = 1 + Math.floor(Math.random() * (total - 1));
  return (current + offset) % total;
}

/** 封面：有图用图，无图或加载失败回落为令牌配色的音符封面 */
function Cover({
  track,
  className,
  iconClassName,
  swap = false,
}: {
  track: MusicTrack;
  className?: string;
  iconClassName?: string;
  /** 曲目切换时播放上浮淡入 */
  swap?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const tone = COVER_TONES[hashString(track.id) % COVER_TONES.length];

  if (track.cover && !failed) {
    return (
      <span
        data-star-music-player-cover=""
        data-star-music-player-swap={swap ? "" : undefined}
        className={cn(
          "relative block shrink-0 overflow-hidden rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)]",
          className,
        )}
      >
        <img
          src={track.cover}
          alt=""
          draggable={false}
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      </span>
    );
  }

  return (
    <span
      data-star-music-player-cover=""
      data-star-music-player-swap={swap ? "" : undefined}
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-[var(--star-radius-md)]",
        tone,
        className,
      )}
    >
      <MusicGlyph className={cn("size-5", iconClassName)} />
    </span>
  );
}

interface PlayerSliderProps {
  /** 钩子部件：进度或音量 */
  part: "progress" | "volume";
  /** 无障碍名称 */
  label: string;
  /** 当前值 */
  value: number;
  /** 最小值，默认 0 */
  min?: number;
  /** 最大值 */
  max: number;
  /** 键盘单步，默认 1 */
  step?: number;
  /** 键盘大步（Shift / PageUp / PageDown），默认 step * 5 */
  largeStep?: number;
  /** 指针取整精度，默认 1 */
  precision?: number;
  /** 是否禁用 */
  disabled?: boolean;
  /** 读屏补充文本 */
  valueText?: string;
  /** 额外类名 */
  className?: string;
  /** 值变化回调 */
  onChange: (value: number) => void;
}

/** 播放器内部滑条：role=slider，支持指针拖拽、方向键、Home / End 与翻页键 */
function PlayerSlider({
  part,
  label,
  value,
  min = 0,
  max,
  step = 1,
  largeStep,
  precision = 1,
  disabled = false,
  valueText,
  className,
  onChange,
}: PlayerSliderProps) {
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const safeMax = max > min ? max : min + 1;
  const clamped = clamp(value, min, safeMax);
  const percent = ((clamped - min) / (safeMax - min)) * 100;
  const bigStep = largeStep ?? step * 5;

  function normalize(next: number): number {
    const rounded = precision > 0 ? Math.round(next / precision) * precision : next;
    return clamp(rounded, min, safeMax);
  }

  function commit(next: number) {
    if (disabled) return;
    onChange(normalize(next));
  }

  function valueFromPointer(clientX: number): number {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return clamped;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    return min + ratio * (safeMax - min);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled) return;
    let next: number | undefined;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      next = clamped - (event.shiftKey ? bigStep : step);
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      next = clamped + (event.shiftKey ? bigStep : step);
    } else if (event.key === "PageDown") {
      next = clamped - bigStep;
    } else if (event.key === "PageUp") {
      next = clamped + bigStep;
    } else if (event.key === "Home") {
      next = min;
    } else if (event.key === "End") {
      next = safeMax;
    }
    if (next === undefined) return;
    event.preventDefault();
    commit(next);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (disabled || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.focus();
    draggingRef.current = true;
    setDragging(true);
    if (typeof event.currentTarget.setPointerCapture === "function") {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    commit(valueFromPointer(event.clientX));
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    commit(valueFromPointer(event.clientX));
  }

  function endDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    const target = event.currentTarget;
    if (
      typeof target.hasPointerCapture === "function" &&
      target.hasPointerCapture(event.pointerId) &&
      typeof target.releasePointerCapture === "function"
    ) {
      target.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <div
      ref={trackRef}
      data-star-music-player-progress={part === "progress" ? "" : undefined}
      data-star-music-player-volume={part === "volume" ? "" : undefined}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-orientation="horizontal"
      aria-valuemin={min}
      aria-valuemax={safeMax}
      aria-valuenow={Math.round(clamped)}
      aria-valuetext={valueText}
      aria-disabled={disabled || undefined}
      data-dragging={String(dragging)}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      className={cn(
        "group relative flex h-5 w-full cursor-pointer touch-none select-none items-center rounded-[var(--star-radius-full)] focus-visible:outline-none",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <div className="relative h-1.5 w-full overflow-hidden rounded-[var(--star-radius-full)] bg-[var(--star-surface-3)]">
        <div
          data-star-motion=""
          className={cn(
            "absolute inset-y-0 left-0 rounded-[var(--star-radius-full)] bg-[var(--star-primary)]",
            !dragging &&
              "transition-[width] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      <span
        aria-hidden="true"
        data-star-motion=""
        className={cn(
          "pointer-events-none absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-[var(--star-radius-full)]",
          "bg-[var(--star-primary)] ring-2 ring-[var(--star-surface)]",
          "group-focus-visible:ring-2 group-focus-visible:ring-[var(--star-ring)] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--star-surface)]",
          !dragging &&
            "transition-[left] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
        )}
        style={{ left: `${percent}%` }}
      />
    </div>
  );
}

interface TrackListProps {
  tracks: MusicTrack[];
  activeIndex: number;
  playing: boolean;
  onSelect: (index: number) => void;
  maxHeight: string;
}

/** 播放列表：当前曲目高亮，播放中把序号换成均衡器 */
function TrackList({ tracks, activeIndex, playing, onSelect, maxHeight }: TrackListProps) {
  return (
    <ScrollArea
      data-star-music-player-list=""
      maxHeight={maxHeight}
      size="thin"
      className="-mx-1 px-1"
    >
      <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
        {tracks.map((track, index) => {
          const active = index === activeIndex;
          return (
            <li key={track.id}>
              <button
                type="button"
                data-star-music-player-track=""
                data-active={String(active)}
                aria-current={active ? "true" : undefined}
                onClick={() => onSelect(index)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-[var(--star-radius-sm)] px-2 py-2 text-left",
                  "transition-colors duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                  active
                    ? "bg-[var(--star-primary-soft)] text-[var(--star-fg)]"
                    : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
                )}
              >
                <span
                  aria-hidden="true"
                  className="grid size-5 shrink-0 place-items-center text-star-2xs tabular-nums text-[var(--star-fg-3)]"
                >
                  {active && playing ? (
                    <Equalizer className="text-[var(--star-primary)]" />
                  ) : (
                    index + 1
                  )}
                </span>
                <Cover
                  track={track}
                  className="size-8 rounded-[var(--star-radius-xs)]"
                  iconClassName="size-3.5"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium">{track.title}</span>
                  <span className="block truncate text-star-2xs text-[var(--star-fg-3)]">
                    {track.artist || "未知艺人"}
                  </span>
                </span>
                <span className="shrink-0 text-star-2xs tabular-nums text-[var(--star-fg-3)]">
                  {formatClock(track.duration ?? 0)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </ScrollArea>
  );
}

/** 根节点基础外观（按样式） */
const ROOT_VARIANT: Record<MusicPlayerVariant, string> = {
  default:
    "w-full max-w-xl rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
  compact:
    "w-full max-w-2xl rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
  vinyl:
    "w-full max-w-md rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
  card: "w-full max-w-sm rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
  pill: "inline-flex w-auto max-w-full flex-col items-start gap-2",
};

const PAD: Record<MusicPlayerSize, string> = {
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};

const COMPACT_PAD: Record<MusicPlayerSize, string> = {
  sm: "px-3 py-2",
  md: "px-4 py-3",
  lg: "px-5 py-4",
};

const TITLE_SIZE: Record<MusicPlayerSize, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

const COVER_SIZE: Record<MusicPlayerSize, string> = {
  sm: "size-12",
  md: "size-16",
  lg: "size-20",
};

const COMPACT_COVER_SIZE: Record<MusicPlayerSize, string> = {
  sm: "size-9",
  md: "size-10",
  lg: "size-12",
};

const DISC_SIZE: Record<MusicPlayerSize, number> = {
  sm: 128,
  md: 168,
  lg: 208,
};

const CONTROL_BOX: Record<MusicPlayerSize, number> = { sm: 28, md: 32, lg: 36 };
const PLAY_BOX: Record<MusicPlayerSize, number> = { sm: 34, md: 40, lg: 46 };
const COMPACT_CONTROL_BOX: Record<MusicPlayerSize, number> = { sm: 26, md: 28, lg: 32 };
const COMPACT_PLAY_BOX: Record<MusicPlayerSize, number> = { sm: 28, md: 32, lg: 36 };
const PILL_COVER_SIZE: Record<MusicPlayerSize, string> = {
  sm: "size-8",
  md: "size-9",
  lg: "size-10",
};
const PILL_CONTROL_BOX: Record<MusicPlayerSize, number> = { sm: 28, md: 30, lg: 32 };

/** 激活态切换按钮：用主色软底区分循环 / 随机 / 列表展开 */
const ACTIVE_TOGGLE_CLASS =
  "border-[var(--star-primary)] bg-[var(--star-primary-soft)] text-[var(--star-primary)] hover:bg-[var(--star-primary-soft)] hover:text-[var(--star-primary)]";

/** 胶囊展开态里的浅色图标按钮 */
const PILL_BUTTON_CLASS =
  "text-[var(--star-primary-fg)] hover:bg-[var(--star-primary-fg)]/15 hover:text-[var(--star-primary-fg)] active:bg-[var(--star-primary-fg)]/25";

/** 黑胶唱片底色：同心沟槽用中性高光 / 投影令牌叠出，不写死黑白 */
const VINYL_BACKGROUND =
  "radial-gradient(circle at 50% 50%, rgb(var(--star-sheen-rgb) / 0.18) 0 10%, transparent 11%), repeating-radial-gradient(circle at 50% 50%, rgb(var(--star-shade-rgb) / 0.94) 0 2px, rgb(var(--star-shade-rgb) / 0.82) 3px 5px, rgb(var(--star-shade-rgb) / 0.94) 6px 8px)";

/**
 * 音乐播放器
 * 多种样式共用一套播放语义；进度与音量用内部滑条实现键盘与指针双路径，
 * 有 `src` 时驱动真实 `<audio>`，没有时按 `duration` 模拟推进，方便直接做原型。
 * @param props 曲目列表、样式、尺寸与受控状态
 * @returns 播放器根节点
 */
export const MusicPlayer = forwardRef<HTMLDivElement, MusicPlayerProps>(
  function MusicPlayer(
    {
      tracks,
      variant = "default",
      size = "md",
      index,
      defaultIndex = 0,
      onIndexChange,
      playing: playingProp,
      defaultPlaying = false,
      onPlayingChange,
      progress: progressProp,
      defaultProgress = 0,
      onProgressChange,
      volume: volumeProp,
      defaultVolume = 0.8,
      onVolumeChange,
      muted: mutedProp,
      defaultMuted = false,
      onMutedChange,
      loop: loopProp,
      defaultLoop = "off",
      onLoopChange,
      shuffle: shuffleProp,
      defaultShuffle = false,
      onShuffleChange,
      playlistOpen: playlistOpenProp,
      defaultPlaylistOpen,
      onPlaylistOpenChange,
      expanded: expandedProp,
      defaultExpanded = false,
      onExpandedChange,
      showPlaylist = true,
      animated = true,
      emptyText = "播放列表为空",
      label = "音乐播放器",
      className,
      style,
      ...props
    },
    ref,
  ) {
    const reduce = useReducedMotion();
    const motionOn = animated && !reduce;
    const playerId = useId();
    const playlistId = `${playerId}-playlist`;
    const pillId = `${playerId}-pill`;
    const pillControlsId = `${playerId}-pill-controls`;

    const [rawIndex, setIndex] = useControllableState<number>({
      value: index,
      defaultValue: defaultIndex,
      onChange: (next) => {
        const track = tracks[next];
        if (track) onIndexChange?.(next, track);
      },
    });
    const [playing, setPlaying] = useControllableState<boolean>({
      value: playingProp,
      defaultValue: defaultPlaying,
      onChange: onPlayingChange,
    });
    const [progress, setProgress] = useControllableState<number>({
      value: progressProp,
      defaultValue: defaultProgress,
      onChange: onProgressChange,
    });
    const [volume, setVolume] = useControllableState<number>({
      value: volumeProp,
      defaultValue: defaultVolume,
      onChange: onVolumeChange,
    });
    const [muted, setMuted] = useControllableState<boolean>({
      value: mutedProp,
      defaultValue: defaultMuted,
      onChange: onMutedChange,
    });
    const [loop, setLoop] = useControllableState<MusicPlayerLoop>({
      value: loopProp,
      defaultValue: defaultLoop,
      onChange: onLoopChange,
    });
    const [shuffle, setShuffle] = useControllableState<boolean>({
      value: shuffleProp,
      defaultValue: defaultShuffle,
      onChange: onShuffleChange,
    });
    const [playlistOpen, setPlaylistOpen] = useControllableState<boolean>({
      value: playlistOpenProp,
      defaultValue: defaultPlaylistOpen ?? variant === "card",
      onChange: onPlaylistOpenChange,
    });
    const [expanded, setExpanded] = useControllableState<boolean>({
      value: expandedProp,
      defaultValue: defaultExpanded,
      onChange: onExpandedChange,
    });

    const total = tracks.length;
    const safeIndex = total > 0 ? clamp(Math.round(rawIndex), 0, total - 1) : 0;
    const currentTrack = total > 0 ? tracks[safeIndex] : undefined;
    const trackId = currentTrack?.id;
    const trackSrc = currentTrack?.src;
    const safeVolume = clamp(volume, 0, 1);

    const audioRef = useRef<HTMLAudioElement | null>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const pillRef = useRef<HTMLDivElement>(null);
    const [audioMeta, setAudioMeta] = useState<{ id: string; duration: number } | null>(null);
    const audioDuration = audioMeta && audioMeta.id === trackId ? audioMeta.duration : 0;
    const safeDuration = Math.max(
      0,
      audioDuration > 0 ? audioDuration : (currentTrack?.duration ?? 0),
    );
    const displayedProgress = safeDuration > 0 ? clamp(progress, 0, safeDuration) : 0;

    const progressRef = useRef(progress);
    progressRef.current = progress;
    const previousTrackIdRef = useRef<string | undefined>(trackId);
    const handleEndedRef = useRef<() => void>(() => undefined);
    const wasExpandedRef = useRef(expanded);

    function commitProgress(next: number) {
      const bounded = clamp(next, 0, safeDuration > 0 ? safeDuration : Math.max(0, next));
      progressRef.current = bounded;
      setProgress(bounded);
    }

    function seekTo(next: number) {
      const bounded = clamp(next, 0, safeDuration > 0 ? safeDuration : Math.max(0, next));
      commitProgress(bounded);
      const audio = audioRef.current;
      if (!audio) return;
      try {
        audio.currentTime = bounded;
      } catch {
        // 元数据未就绪时忽略 seek
      }
    }

    /** 切到指定曲目：同一批更新里把进度归零，避免新曲目先闪一帧末尾进度 */
    function goToIndex(nextIndex: number) {
      progressRef.current = 0;
      setProgress(0);
      setIndex(nextIndex);
    }

    const playAudio = useCallback(() => {
      const audio = audioRef.current;
      if (!audio || typeof audio.play !== "function") return;
      try {
        const result = audio.play();
        if (result && typeof result.catch === "function") {
          void result.catch(() => {
            setPlaying(false);
          });
        }
      } catch {
        // 受限环境不支持 play()
      }
    }, [setPlaying]);

    function togglePlay() {
      if (total === 0) return;
      if (playing) {
        setPlaying(false);
        return;
      }
      if (safeDuration > 0 && displayedProgress >= safeDuration) seekTo(0);
      setPlaying(true);
    }

    function toggleExpanded() {
      setExpanded(!expanded);
    }

    function selectTrack(nextIndex: number) {
      if (total === 0) return;
      const bounded = clamp(nextIndex, 0, total - 1);
      if (bounded === safeIndex) {
        if (playing) {
          setPlaying(false);
        } else {
          if (safeDuration > 0 && displayedProgress >= safeDuration) seekTo(0);
          setPlaying(true);
        }
        return;
      }
      goToIndex(bounded);
      if (!playing) setPlaying(true);
    }

    function goNext() {
      if (total === 0) return;
      const next =
        shuffle && total > 1
          ? randomOtherIndex(safeIndex, total)
          : (safeIndex + 1) % total;
      if (next === safeIndex) {
        seekTo(0);
        return;
      }
      goToIndex(next);
    }

    function goPrev() {
      if (total === 0) return;
      if (displayedProgress > 3) {
        seekTo(0);
        return;
      }
      const prev = (safeIndex - 1 + total) % total;
      if (prev === safeIndex) {
        seekTo(0);
        return;
      }
      goToIndex(prev);
    }

    function handleEnded() {
      if (total === 0) {
        setPlaying(false);
        return;
      }
      if (loop === "one") {
        seekTo(0);
        if (trackSrc) playAudio();
        return;
      }
      let nextIndex: number | null = null;
      if (shuffle && total > 1) nextIndex = randomOtherIndex(safeIndex, total);
      else if (safeIndex + 1 < total) nextIndex = safeIndex + 1;
      else if (loop === "all") nextIndex = 0;
      if (nextIndex === null) {
        setPlaying(false);
        return;
      }
      if (nextIndex === safeIndex) {
        seekTo(0);
        if (trackSrc) playAudio();
        return;
      }
      goToIndex(nextIndex);
    }

    handleEndedRef.current = handleEnded;

    function handleAudioMetadata(event: SyntheticEvent<HTMLAudioElement>) {
      const audio = event.currentTarget;
      const nextDuration =
        Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
      if (!trackId || nextDuration <= 0) return;
      setAudioMeta((previous) =>
        previous && previous.id === trackId && previous.duration === nextDuration
          ? previous
          : { id: trackId, duration: nextDuration },
      );
    }

    function handleAudioTime(event: SyntheticEvent<HTMLAudioElement>) {
      const next = event.currentTarget.currentTime;
      progressRef.current = next;
      setProgress(next);
    }

    // 切歌后把进度归零；首次拿到数据不重置，避免清掉 defaultProgress
    useEffect(() => {
      const previous = previousTrackIdRef.current;
      previousTrackIdRef.current = trackId;
      if (!previous || previous === trackId) return;
      // 内部切歌已在 goToIndex 里归零，这里只接住外部直接改 index 的情况
      if (progressRef.current === 0) return;
      progressRef.current = 0;
      setProgress(0);
      const audio = audioRef.current;
      if (!audio) return;
      try {
        audio.currentTime = 0;
      } catch {
        // 新音频尚未加载时忽略
      }
    }, [trackId, setProgress]);

    // 无 src 且进度非受控：按曲目 duration 模拟推进
    useEffect(() => {
      if (!playing || !trackId || trackSrc) return;
      if (progressProp !== undefined) return;
      if (safeDuration <= 0) return;
      const tick = 250;
      const step = tick / 1000;
      const timer = window.setInterval(() => {
        const next = progressRef.current + step;
        if (next >= safeDuration) {
          if (loop === "one") {
            progressRef.current = 0;
            setProgress(0);
            return;
          }
          window.clearInterval(timer);
          progressRef.current = safeDuration;
          setProgress(safeDuration);
          handleEndedRef.current();
          return;
        }
        progressRef.current = next;
        setProgress(next);
      }, tick);
      return () => window.clearInterval(timer);
    }, [playing, trackId, trackSrc, progressProp, safeDuration, loop, setProgress]);

    // 真实音频：播放 / 暂停跟随状态
    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;
      if (playing) {
        playAudio();
        return;
      }
      if (typeof audio.pause === "function" && !audio.paused) {
        audio.pause();
      }
    }, [playing, trackId, trackSrc, playAudio]);

    // 真实音频：音量与静音跟随状态
    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;
      try {
        audio.volume = safeVolume;
        audio.muted = muted;
      } catch {
        // 某些环境不允许写音量
      }
    }, [safeVolume, muted, trackId, trackSrc]);

    // 受控进度变化时同步到真实音频
    useEffect(() => {
      if (progressProp === undefined) return;
      const audio = audioRef.current;
      if (!audio) return;
      const max = safeDuration > 0 ? safeDuration : progressProp;
      const target = clamp(progressProp, 0, Math.max(0, max));
      if (
        Number.isFinite(audio.duration) &&
        Math.abs(audio.currentTime - target) > 0.5
      ) {
        try {
          audio.currentTime = target;
        } catch {
          // 元数据未就绪时忽略
        }
      }
    }, [progressProp, safeDuration, trackId]);

    // 收起胶囊时若焦点还在控制区里，把焦点还给胶囊本身的展开按钮
    useEffect(() => {
      const wasExpanded = wasExpandedRef.current;
      wasExpandedRef.current = expanded;
      if (!wasExpanded || expanded) return;
      const active = document.activeElement;
      if (active instanceof HTMLElement && pillRef.current?.contains(active)) {
        toggleRef.current?.focus();
      }
    }, [expanded]);

    if (!currentTrack) {
      const pillEmpty = variant === "pill";
      return (
        <div
          ref={ref}
          data-star-music-player=""
          data-variant={variant}
          data-size={size}
          data-playing="false"
          data-animated={String(motionOn)}
          data-star-motion=""
          role="region"
          aria-label={label}
          className={cn("relative text-[var(--star-fg)]", ROOT_VARIANT[variant], className)}
          style={style}
          {...props}
        >
          <div
            data-star-music-player-empty=""
            className={cn(
              pillEmpty
                ? "inline-flex items-center gap-2 rounded-[var(--star-radius-full)] border border-[var(--star-border)] bg-[var(--star-surface)] px-4 py-2.5 shadow-[var(--star-shadow-card)]"
                : "flex flex-col items-center justify-center gap-2 text-center",
              !pillEmpty && PAD[size],
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "grid place-items-center rounded-[var(--star-radius-full)] bg-[var(--star-surface-2)] text-[var(--star-fg-3)]",
                pillEmpty ? "size-8" : "size-10",
              )}
            >
              <MusicGlyph className={pillEmpty ? "size-4" : "size-5"} />
            </span>
            <p className="text-sm font-medium text-[var(--star-fg)]">{emptyText}</p>
          </div>
        </div>
      );
    }

    const compact = variant === "compact";
    const pill = variant === "pill";
    const controlBox = compact ? COMPACT_CONTROL_BOX[size] : CONTROL_BOX[size];
    const playBox = compact ? COMPACT_PLAY_BOX[size] : PLAY_BOX[size];
    const subtitle =
      [currentTrack.artist, currentTrack.album].filter(Boolean).join(" · ") || "未知艺人";
    const playlistVisible = showPlaylist && total > 1 && !compact && !pill;
    const loopLabel =
      loop === "off"
        ? "开启循环播放"
        : loop === "all"
          ? "切换为单曲循环"
          : "关闭循环播放";

    function renderTransport(controlSize: number, playSize: number) {
      return (
        <>
          <IconButton
            data-star-music-player-prev=""
            icon={<PrevGlyph />}
            label="上一首"
            size={controlSize}
            type="text"
            tooltip={false}
            onClick={goPrev}
          />
          <IconButton
            data-star-music-player-play=""
            icon={playing ? <PauseGlyph /> : <PlayGlyph />}
            label={playing ? "暂停" : "播放"}
            size={playSize}
            shape="circle"
            type="primary"
            tooltip={false}
            onClick={togglePlay}
          />
          <IconButton
            data-star-music-player-next=""
            icon={<NextGlyph />}
            label="下一首"
            size={controlSize}
            type="text"
            tooltip={false}
            onClick={goNext}
          />
        </>
      );
    }

    const shuffleButton = (
      <IconButton
        data-star-music-player-shuffle=""
        icon={<ShuffleGlyph />}
        label={shuffle ? "关闭随机播放" : "开启随机播放"}
        aria-pressed={shuffle}
        size={controlBox}
        type={shuffle ? "default" : "text"}
        className={shuffle ? ACTIVE_TOGGLE_CLASS : undefined}
        tooltip={false}
        onClick={() => setShuffle(!shuffle)}
      />
    );

    const loopButton = (
      <IconButton
        data-star-music-player-loop=""
        data-loop={loop}
        icon={loop === "one" ? <LoopOneGlyph /> : <LoopGlyph />}
        label={loopLabel}
        aria-pressed={loop !== "off"}
        size={controlBox}
        type={loop !== "off" ? "default" : "text"}
        className={loop !== "off" ? ACTIVE_TOGGLE_CLASS : undefined}
        tooltip={false}
        onClick={() =>
          setLoop(loop === "off" ? "all" : loop === "all" ? "one" : "off")
        }
      />
    );

    const muteButton = (
      <IconButton
        data-star-music-player-mute=""
        icon={muted || safeVolume === 0 ? <MuteGlyph /> : <VolumeGlyph />}
        label={muted ? "取消静音" : "静音"}
        aria-pressed={muted}
        size={controlBox}
        type="text"
        tooltip={false}
        onClick={() => setMuted(!muted)}
      />
    );

    const volumeSlider = (
      <PlayerSlider
        part="volume"
        label="音量"
        value={Math.round(safeVolume * 100)}
        max={100}
        step={5}
        largeStep={20}
        valueText={`${Math.round(safeVolume * 100)}%`}
        onChange={(next) => {
          const nextVolume = clamp(next / 100, 0, 1);
          setVolume(nextVolume);
          if (nextVolume > 0 && muted) setMuted(false);
        }}
      />
    );

    const playlistToggle = playlistVisible ? (
      <IconButton
        data-star-music-player-playlist-toggle=""
        icon={<QueueGlyph />}
        label={playlistOpen ? "收起播放列表" : "展开播放列表"}
        aria-expanded={playlistOpen}
        aria-controls={playlistId}
        size={controlBox}
        type={playlistOpen ? "default" : "text"}
        className={playlistOpen ? ACTIVE_TOGGLE_CLASS : undefined}
        tooltip={false}
        onClick={() => setPlaylistOpen(!playlistOpen)}
      />
    ) : null;

    const playlistPanel = playlistVisible ? (
      <div
        id={playlistId}
        data-star-music-player-playlist=""
        data-open={String(playlistOpen)}
        className={cn(
          "grid",
          motionOn &&
            "transition-[grid-template-rows,opacity] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
          playlistOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
        inert={!playlistOpen || undefined}
        aria-hidden={!playlistOpen || undefined}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-[var(--star-border)] pt-3">
            <TrackList
              tracks={tracks}
              activeIndex={safeIndex}
              playing={playing}
              onSelect={selectTrack}
              maxHeight={variant === "card" ? "13rem" : "11rem"}
            />
          </div>
        </div>
      </div>
    ) : null;

    const progressRow = (
      <div className="flex w-full items-center gap-2">
        <span className="w-9 shrink-0 text-right text-star-2xs tabular-nums text-[var(--star-fg-3)]">
          {formatClock(displayedProgress)}
        </span>
        <PlayerSlider
          part="progress"
          label="播放进度"
          value={displayedProgress}
          max={Math.max(1, Math.round(safeDuration))}
          step={5}
          largeStep={15}
          disabled={safeDuration <= 0}
          valueText={`${formatClock(displayedProgress)} / ${formatClock(safeDuration)}`}
          onChange={seekTo}
          className="min-w-0 flex-1"
        />
        <span className="w-9 shrink-0 text-star-2xs tabular-nums text-[var(--star-fg-3)]">
          {formatClock(safeDuration)}
        </span>
      </div>
    );

    const volumeRow = (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--star-border)] pt-3">
        <div className="flex min-w-28 max-w-48 flex-1 items-center gap-1">
          {muteButton}
          <div className="min-w-0 flex-1">{volumeSlider}</div>
        </div>
        {playlistToggle ? <div className="ml-auto">{playlistToggle}</div> : null}
      </div>
    );

    const titleRow = (
      <div
        key={`${trackId}-title`}
        data-star-music-player-swap=""
        className="flex min-w-0 items-center gap-2"
      >
        <span
          data-star-music-player-title=""
          className={cn("truncate font-semibold text-[var(--star-fg)]", TITLE_SIZE[size])}
        >
          {currentTrack.title}
        </span>
        {playing ? <Equalizer className="text-[var(--star-primary)]" /> : null}
      </div>
    );

    const artistText = (
      <span
        key={`${trackId}-artist`}
        data-star-music-player-artist=""
        data-star-music-player-swap=""
        className="mt-0.5 block truncate text-xs text-[var(--star-fg-3)]"
      >
        {subtitle}
      </span>
    );

    const pillContent = (
      <div className="relative inline-flex max-w-full">
        {playing && motionOn ? (
          <span
            aria-hidden="true"
            data-star-music-player-pulse=""
            className="pointer-events-none absolute -inset-0.5 rounded-[var(--star-radius-full)] border border-[var(--star-primary)]"
          />
        ) : null}
        <div
          id={pillId}
          ref={pillRef}
          data-star-music-player-pill=""
          data-expanded={String(expanded)}
          role="group"
          aria-label={`${currentTrack.title}${subtitle ? ` · ${subtitle}` : ""}`}
          className={cn(
            "relative flex max-w-full items-center overflow-hidden rounded-[var(--star-radius-full)] border",
            motionOn &&
              "transition-[background-color,border-color,color,box-shadow] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
            expanded
              ? "border-transparent bg-[var(--star-primary)] text-[var(--star-primary-fg)] shadow-[var(--star-shadow-pop)]"
              : "border-[var(--star-border)] bg-[var(--star-surface)] text-[var(--star-fg)] shadow-[var(--star-shadow-card)]",
          )}
        >
          {expanded ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgb(var(--star-sheen-rgb) / 0.28), rgb(var(--star-sheen-rgb) / 0.04) 45%, transparent)",
              }}
            />
          ) : null}
          <button
            type="button"
            ref={toggleRef}
            data-star-music-player-pill-toggle=""
            aria-expanded={expanded}
            aria-controls={pillControlsId}
            aria-label={`${expanded ? "收起播放器" : "展开播放器"}：${currentTrack.title}`}
            onClick={toggleExpanded}
            className={cn(
              "relative z-10 flex min-w-0 cursor-pointer items-center rounded-[var(--star-radius-full)] p-1",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset",
              expanded
                ? "focus-visible:ring-[var(--star-primary-fg)]"
                : "focus-visible:ring-[var(--star-ring)]",
            )}
          >
            <Cover
              key={trackId}
              swap
              track={currentTrack}
              className={cn(
                "rounded-[var(--star-radius-full)]",
                PILL_COVER_SIZE[size],
                expanded && "ring-2 ring-[var(--star-primary-fg)]/55",
              )}
              iconClassName="size-4"
            />
            <div
              data-star-music-player-pill-title=""
              className={cn(
                "grid min-w-0",
                motionOn &&
                  "transition-[grid-template-columns,opacity] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
              )}
              style={{
                gridTemplateColumns: expanded ? "0fr" : "1fr",
                opacity: expanded ? 0 : 1,
              }}
            >
              <div className="min-w-0 overflow-hidden">
                <div className="flex items-center gap-2 pl-2.5 pr-3.5">
                  <span
                    key={`${trackId}-pill-title`}
                    data-star-music-player-title=""
                    data-star-music-player-swap=""
                    className="max-w-40 truncate text-xs font-medium"
                  >
                    {currentTrack.title}
                  </span>
                  {playing ? <Equalizer className="text-[var(--star-primary)]" /> : null}
                </div>
              </div>
            </div>
          </button>
          <div
            id={pillControlsId}
            data-star-music-player-pill-controls=""
            className={cn(
              "relative z-10 grid min-w-0",
              motionOn &&
                "transition-[grid-template-columns,opacity] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
            )}
            style={{
              gridTemplateColumns: expanded ? "1fr" : "0fr",
              opacity: expanded ? 1 : 0,
            }}
            inert={!expanded || undefined}
            aria-hidden={!expanded || undefined}
          >
            <div className="min-w-0 overflow-hidden">
              <div className="flex items-center gap-0.5 pl-1 pr-2.5">
                <span aria-hidden="true" data-star-music-player-dots="">
                  <span />
                  <span />
                  <span />
                </span>
                <IconButton
                  data-star-music-player-prev=""
                  icon={<PrevGlyph />}
                  label="上一首"
                  size={PILL_CONTROL_BOX[size]}
                  type="text"
                  tooltip={false}
                  className={PILL_BUTTON_CLASS}
                  onClick={goPrev}
                />
                <IconButton
                  data-star-music-player-play=""
                  icon={playing ? <PauseGlyph /> : <PlayGlyph />}
                  label={playing ? "暂停" : "播放"}
                  size={PILL_CONTROL_BOX[size] + 2}
                  type="text"
                  tooltip={false}
                  className={PILL_BUTTON_CLASS}
                  onClick={togglePlay}
                />
                <IconButton
                  data-star-music-player-next=""
                  icon={<NextGlyph />}
                  label="下一首"
                  size={PILL_CONTROL_BOX[size]}
                  type="text"
                  tooltip={false}
                  className={PILL_BUTTON_CLASS}
                  onClick={goNext}
                />
                <IconButton
                  data-star-music-player-loop=""
                  data-loop={loop}
                  icon={loop === "one" ? <LoopOneGlyph /> : <LoopGlyph />}
                  label={loopLabel}
                  aria-pressed={loop !== "off"}
                  size={PILL_CONTROL_BOX[size]}
                  type="text"
                  tooltip={false}
                  className={cn(
                    PILL_BUTTON_CLASS,
                    loop !== "off" && "bg-[var(--star-primary-fg)]/20",
                  )}
                  onClick={() =>
                    setLoop(loop === "off" ? "all" : loop === "all" ? "one" : "off")
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );

    let body: ReactNode;
    if (pill) {
      body = pillContent;
    } else if (variant === "compact") {
      body = (
        <div className={cn("flex flex-col gap-2", COMPACT_PAD[size])}>
          <div className="flex items-center gap-3">
            <Cover
              key={trackId}
              swap
              track={currentTrack}
              className={COMPACT_COVER_SIZE[size]}
              iconClassName="size-4"
            />
            <div data-star-music-player-info="" className="min-w-0 flex-1">
              {titleRow}
              <span
                key={`${trackId}-artist`}
                data-star-music-player-artist=""
                data-star-music-player-swap=""
                className="block truncate text-star-2xs text-[var(--star-fg-3)]"
              >
                {subtitle}
              </span>
            </div>
            <div
              data-star-music-player-controls=""
              className="flex shrink-0 items-center gap-0.5"
            >
              {renderTransport(COMPACT_CONTROL_BOX[size], playBox)}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <PlayerSlider
              part="progress"
              label="播放进度"
              value={displayedProgress}
              max={Math.max(1, Math.round(safeDuration))}
              step={5}
              largeStep={15}
              disabled={safeDuration <= 0}
              valueText={`${formatClock(displayedProgress)} / ${formatClock(safeDuration)}`}
              onChange={seekTo}
              className="min-w-0 flex-1"
            />
            <span className="shrink-0 text-star-2xs tabular-nums text-[var(--star-fg-3)]">
              {formatClock(displayedProgress)} / {formatClock(safeDuration)}
            </span>
          </div>
        </div>
      );
    } else if (variant === "vinyl") {
      const disc = DISC_SIZE[size];
      body = (
        <div className={cn("flex flex-col items-center gap-3", PAD[size])}>
          <div className="relative" style={{ width: disc, height: disc }}>
            <div
              data-star-music-player-disc=""
              className="relative grid size-full place-items-center rounded-[var(--star-radius-full)] border border-[var(--star-border-strong)] shadow-[var(--star-shadow-card)]"
              style={{ background: VINYL_BACKGROUND }}
            >
              <Cover
                key={trackId}
                swap
                track={currentTrack}
                className="size-[46%] rounded-[var(--star-radius-full)] shadow-[var(--star-shadow-raise)]"
                iconClassName="size-7"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute size-2.5 rounded-[var(--star-radius-full)] bg-[var(--star-bg)] ring-1 ring-[var(--star-border-strong)]"
              />
            </div>
            <span
              data-star-music-player-tonearm=""
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -right-2 -top-2 size-[46%] origin-[82%_14%] text-[var(--star-fg-3)]",
                "transition-transform duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
                playing && motionOn ? "rotate-[8deg]" : "rotate-[-12deg]",
              )}
            >
              <svg viewBox="0 0 100 100" className="size-full overflow-visible">
                <circle
                  cx="82"
                  cy="14"
                  r="9"
                  fill="var(--star-surface-2)"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="82" cy="14" r="3.5" fill="currentColor" />
                <path
                  d="M82 14 60 62"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <rect
                  x="54"
                  y="59"
                  width="12"
                  height="17"
                  rx="3"
                  transform="rotate(-22 60 67.5)"
                  fill="currentColor"
                />
              </svg>
            </span>
          </div>
          <div
            data-star-music-player-info=""
            className="flex w-full min-w-0 flex-col items-center text-center"
          >
            <div className="flex min-w-0 max-w-full items-center gap-2">
              <span
                key={`${trackId}-title`}
                data-star-music-player-title=""
                data-star-music-player-swap=""
                className={cn(
                  "truncate font-semibold text-[var(--star-fg)]",
                  TITLE_SIZE[size],
                )}
              >
                {currentTrack.title}
              </span>
              {playing ? <Equalizer className="text-[var(--star-primary)]" /> : null}
            </div>
            {artistText}
          </div>
          {progressRow}
          <div
            data-star-music-player-controls=""
            className="flex items-center justify-center gap-1"
          >
            {shuffleButton}
            {renderTransport(controlBox, playBox)}
            {loopButton}
          </div>
          {volumeRow}
          {playlistPanel}
        </div>
      );
    } else if (variant === "card") {
      body = (
        <div className={cn("flex flex-col gap-3", PAD[size])}>
          <Cover
            key={trackId}
            swap
            track={currentTrack}
            className="aspect-square w-full"
            iconClassName="size-12"
          />
          <div data-star-music-player-info="" className="min-w-0">
            {titleRow}
            {artistText}
          </div>
          {progressRow}
          <div
            data-star-music-player-controls=""
            className="flex items-center justify-center gap-1"
          >
            {shuffleButton}
            {renderTransport(controlBox, playBox)}
            {loopButton}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="flex min-w-28 max-w-48 flex-1 items-center gap-1">
              {muteButton}
              <div className="min-w-0 flex-1">{volumeSlider}</div>
            </div>
          </div>
          {playlistPanel}
        </div>
      );
    } else {
      body = (
        <div className={cn("flex flex-col gap-3", PAD[size])}>
          <div className="flex items-center gap-3">
            <Cover
              key={trackId}
              swap
              track={currentTrack}
              className={COVER_SIZE[size]}
              iconClassName="size-6"
            />
            <div data-star-music-player-info="" className="min-w-0 flex-1">
              {titleRow}
              {artistText}
            </div>
          </div>
          {progressRow}
          <div
            data-star-music-player-controls=""
            className="flex items-center justify-center gap-1"
          >
            {shuffleButton}
            {renderTransport(controlBox, playBox)}
            {loopButton}
          </div>
          {volumeRow}
          {playlistPanel}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        data-star-music-player=""
        data-variant={variant}
        data-size={size}
        data-playing={String(playing)}
        data-animated={String(motionOn)}
        data-star-motion=""
        role="region"
        aria-label={label}
        className={cn("relative text-[var(--star-fg)]", ROOT_VARIANT[variant], className)}
        style={style}
        {...props}
      >
        {trackSrc ? (
          <audio
            key={trackId}
            ref={audioRef}
            data-star-music-player-audio=""
            src={trackSrc}
            preload="metadata"
            className="hidden"
            onLoadedMetadata={handleAudioMetadata}
            onDurationChange={handleAudioMetadata}
            onTimeUpdate={handleAudioTime}
            onEnded={handleEnded}
          />
        ) : null}
        {body}
      </div>
    );
  },
);

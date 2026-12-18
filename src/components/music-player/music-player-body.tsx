"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Cover } from "./music-player-cover";
import { Equalizer } from "./music-player-glyphs";
import { PlayerSlider } from "./music-player-slider";
import {
  COMPACT_CONTROL_BOX,
  COMPACT_COVER_SIZE,
  COMPACT_PAD,
  COVER_SIZE,
  DISC_SIZE,
  PAD,
  TITLE_SIZE,
  VINYL_BACKGROUND,
} from "./music-player-styles";
import type { MusicPlayerSize, MusicTrack } from "./music-player";
import { formatClock } from "./music-player-utils";

/** 非胶囊样式共用的渲染片段，避免在组件主体里堆叠四套近似 JSX */
interface MusicPlayerBodyProps {
  variant: "default" | "compact" | "vinyl" | "card";
  size: MusicPlayerSize;
  track: MusicTrack;
  trackId: string | undefined;
  playing: boolean;
  motionOn: boolean;
  subtitle: string;
  displayedProgress: number;
  safeDuration: number;
  controlBox: number;
  playBox: number;
  progressRow: ReactNode;
  volumeRow: ReactNode;
  titleRow: ReactNode;
  artistText: ReactNode;
  shuffleButton: ReactNode;
  loopButton: ReactNode;
  muteButton: ReactNode;
  volumeSlider: ReactNode;
  playlistPanel: ReactNode;
  renderTransport: (controlSize: number, playSize: number) => ReactNode;
  onSeek: (next: number) => void;
}

/** 标准 / 紧凑 / 黑胶 / 歌单卡片四种主体布局 */
export function MusicPlayerBody({
  variant,
  size,
  track,
  trackId,
  playing,
  motionOn,
  subtitle,
  displayedProgress,
  safeDuration,
  controlBox,
  playBox,
  progressRow,
  volumeRow,
  titleRow,
  artistText,
  shuffleButton,
  loopButton,
  muteButton,
  volumeSlider,
  playlistPanel,
  renderTransport,
  onSeek,
}: MusicPlayerBodyProps) {
  if (variant === "compact") {
    return (
      <div className={cn("flex flex-col gap-2", COMPACT_PAD[size])}>
        <div className="flex items-center gap-3">
          <Cover
            key={trackId}
            swap
            track={track}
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
            onChange={onSeek}
            className="min-w-0 flex-1"
          />
          <span className="shrink-0 text-star-2xs tabular-nums text-[var(--star-fg-3)]">
            {formatClock(displayedProgress)} / {formatClock(safeDuration)}
          </span>
        </div>
      </div>
    );
  }

  if (variant === "vinyl") {
    const disc = DISC_SIZE[size];
    return (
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
              track={track}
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
              {track.title}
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
  }

  if (variant === "card") {
    return (
      <div className={cn("flex flex-col gap-3", PAD[size])}>
        <Cover
          key={trackId}
          swap
          track={track}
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
  }

  return (
    <div className={cn("flex flex-col gap-3", PAD[size])}>
      <div className="flex items-center gap-3">
        <Cover
          key={trackId}
          swap
          track={track}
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

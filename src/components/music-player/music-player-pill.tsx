"use client";

import type { RefObject } from "react";
import { cn } from "../../lib/cn";
import { IconButton } from "../icon-button";
import { Cover } from "./music-player-cover";
import { Equalizer, LoopGlyph, LoopOneGlyph, NextGlyph, PauseGlyph, PlayGlyph, PrevGlyph } from "./music-player-glyphs";
import { PILL_BUTTON_CLASS, PILL_CONTROL_BOX, PILL_COVER_SIZE } from "./music-player-styles";
import type { MusicPlayerLoop, MusicPlayerSize, MusicTrack } from "./music-player";

interface MusicPlayerPillProps {
  size: MusicPlayerSize;
  playing: boolean;
  motionOn: boolean;
  expanded: boolean;
  pillId: string;
  pillControlsId: string;
  track: MusicTrack;
  trackId: string | undefined;
  subtitle: string;
  loop: MusicPlayerLoop;
  loopLabel: string;
  pillRef: RefObject<HTMLDivElement | null>;
  toggleRef: RefObject<HTMLButtonElement | null>;
  onToggleExpanded: () => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onCycleLoop: () => void;
}

/** 悬浮胶囊样式：展开后显示三点动效与传输控制 */
export function MusicPlayerPill({
  size,
  playing,
  motionOn,
  expanded,
  pillId,
  pillControlsId,
  track,
  trackId,
  subtitle,
  loop,
  loopLabel,
  pillRef,
  toggleRef,
  onToggleExpanded,
  onPrev,
  onNext,
  onTogglePlay,
  onCycleLoop,
}: MusicPlayerPillProps) {
  return (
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
        aria-label={`${track.title}${subtitle ? ` · ${subtitle}` : ""}`}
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
          aria-label={`${expanded ? "收起播放器" : "展开播放器"}：${track.title}`}
          onClick={onToggleExpanded}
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
            track={track}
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
                  {track.title}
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
                onClick={onPrev}
              />
              <IconButton
                data-star-music-player-play=""
                icon={playing ? <PauseGlyph /> : <PlayGlyph />}
                label={playing ? "暂停" : "播放"}
                size={PILL_CONTROL_BOX[size] + 2}
                type="text"
                tooltip={false}
                className={PILL_BUTTON_CLASS}
                onClick={onTogglePlay}
              />
              <IconButton
                data-star-music-player-next=""
                icon={<NextGlyph />}
                label="下一首"
                size={PILL_CONTROL_BOX[size]}
                type="text"
                tooltip={false}
                className={PILL_BUTTON_CLASS}
                onClick={onNext}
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
                onClick={onCycleLoop}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

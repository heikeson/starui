"use client";

import { cn } from "../../lib/cn";
import { ScrollArea } from "../scroll-area";
import type { MusicTrack } from "./music-player";
import { Cover } from "./music-player-cover";
import { Equalizer } from "./music-player-glyphs";
import { formatClock } from "./music-player-utils";

interface TrackListProps {
  tracks: MusicTrack[];
  activeIndex: number;
  playing: boolean;
  onSelect: (index: number) => void;
  maxHeight: string;
}

/** 播放列表：当前曲目高亮，播放中把序号换成均衡器 */
export function TrackList({ tracks, activeIndex, playing, onSelect, maxHeight }: TrackListProps) {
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

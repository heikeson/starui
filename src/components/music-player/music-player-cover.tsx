"use client";

import { useState } from "react";
import { cn } from "../../lib/cn";
import type { MusicTrack } from "./music-player";
import { MusicGlyph } from "./music-player-glyphs";
import { COVER_TONES, hashString } from "./music-player-utils";

/** 封面：有图用图，无图或加载失败回落为令牌配色的音符封面 */
export function Cover({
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

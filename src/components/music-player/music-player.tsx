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
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { clamp } from "../../lib/math";
import { IconButton } from "../icon-button";
import { MusicPlayerBody } from "./music-player-body";
import {
  Equalizer,
  LoopGlyph,
  LoopOneGlyph,
  MusicGlyph,
  MuteGlyph,
  NextGlyph,
  PauseGlyph,
  PlayGlyph,
  PrevGlyph,
  QueueGlyph,
  ShuffleGlyph,
  VolumeGlyph,
} from "./music-player-glyphs";
import { MusicPlayerPill } from "./music-player-pill";
import { PlayerSlider } from "./music-player-slider";
import {
  ACTIVE_TOGGLE_CLASS,
  COMPACT_CONTROL_BOX,
  COMPACT_PLAY_BOX,
  CONTROL_BOX,
  PAD,
  PLAY_BOX,
  ROOT_VARIANT,
  TITLE_SIZE,
} from "./music-player-styles";
import { TrackList } from "./music-player-track-list";
import { formatClock, randomOtherIndex } from "./music-player-utils";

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
      <MusicPlayerPill
        size={size}
        playing={playing}
        motionOn={motionOn}
        expanded={expanded}
        pillId={pillId}
        pillControlsId={pillControlsId}
        track={currentTrack}
        trackId={trackId}
        subtitle={subtitle}
        loop={loop}
        loopLabel={loopLabel}
        pillRef={pillRef}
        toggleRef={toggleRef}
        onToggleExpanded={toggleExpanded}
        onPrev={goPrev}
        onNext={goNext}
        onTogglePlay={togglePlay}
        onCycleLoop={() => setLoop(loop === "off" ? "all" : loop === "all" ? "one" : "off")}
      />
    );

    const body: ReactNode = pill ? (
      pillContent
    ) : (
      <MusicPlayerBody
        variant={variant as Exclude<MusicPlayerVariant, "pill">}
        size={size}
        track={currentTrack}
        trackId={trackId}
        playing={playing}
        motionOn={motionOn}
        subtitle={subtitle}
        displayedProgress={displayedProgress}
        safeDuration={safeDuration}
        controlBox={controlBox}
        playBox={playBox}
        progressRow={progressRow}
        volumeRow={volumeRow}
        titleRow={titleRow}
        artistText={artistText}
        shuffleButton={shuffleButton}
        loopButton={loopButton}
        muteButton={muteButton}
        volumeSlider={volumeSlider}
        playlistPanel={playlistPanel}
        renderTransport={renderTransport}
        onSeek={seekTo}
      />
    );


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

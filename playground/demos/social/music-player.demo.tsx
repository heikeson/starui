import { useState } from "react";
import {
  MusicPlayer,
  Segmented,
  Switch,
  Tag,
  type MusicPlayerSize,
  type MusicPlayerVariant,
  type MusicTrack,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

const VARIANT_ORDER: MusicPlayerVariant[] = ["default", "compact", "vinyl", "card", "pill"];

const VARIANT_META: Record<
  MusicPlayerVariant,
  { zh: string; en: string; hintZh: string; hintEn: string }
> = {
  default: {
    zh: "标准",
    en: "Default",
    hintZh: "封面、标题、进度与完整控制条，播放列表可折叠。",
    hintEn: "Cover, title, progress and the full transport; the playlist collapses.",
  },
  compact: {
    zh: "紧凑",
    en: "Compact",
    hintZh: "单行播放条，只留上一首 / 播放 / 下一首与细进度。",
    hintEn: "A single-row bar with previous / play / next and a slim progress line.",
  },
  vinyl: {
    zh: "黑胶",
    en: "Vinyl",
    hintZh: "唱片随播放旋转、唱臂落下，标题居中。",
    hintEn: "The record spins while playing, the tonearm drops, and the title centers.",
  },
  card: {
    zh: "歌单卡片",
    en: "Playlist card",
    hintZh: "大封面加常驻曲目列表，适合侧栏或歌单页。",
    hintEn: "A large cover with an always-visible track list for sidebars or playlist pages.",
  },
  pill: {
    zh: "悬浮胶囊",
    en: "Pill",
    hintZh: "点击胶囊在收起 / 展开间切换；收起只留封面与曲名，展开后显示三点动效、传输与循环控制。",
    hintEn: "Click the pill to collapse or expand. Collapsed shows cover and title; expanded reveals the animated dots, transport and loop controls.",
  },
};

/** 按当前语言生成本地确定性曲目（不依赖远程图片或音频） */
function buildTracks(t: (zh: string, en: string) => string): MusicTrack[] {
  return [
    {
      id: "night-flight",
      title: t("夜航", "Night Flight"),
      artist: t("林深", "Lin Shen"),
      album: t("城市微光", "City Glow"),
      duration: 214,
    },
    {
      id: "between-tides",
      title: t("潮汐之间", "Between Tides"),
      artist: t("阿岚", "A Lan"),
      album: t("海面来信", "Letters from the Sea"),
      duration: 187,
    },
    {
      id: "slow-train",
      title: t("慢速列车", "Slow Train"),
      artist: t("白榆", "Bai Yu"),
      album: t("沿途", "Along the Way"),
      duration: 243,
    },
    {
      id: "glass-rain",
      title: t("玻璃雨", "Glass Rain"),
      artist: t("未央", "Wei Yang"),
      album: t("午后", "Afternoon"),
      duration: 198,
    },
    {
      id: "dreaming-stars",
      title: t("星河入梦", "Dreaming Stars"),
      artist: t("林深", "Lin Shen"),
      album: t("城市微光", "City Glow"),
      duration: 226,
    },
  ];
}

/** 音乐播放器：五种样式、尺寸与动效 / 播放列表开关。 */
export function MusicPlayerDemo() {
  const { t } = useI18n();
  const tracks = buildTracks(t);
  const [variant, setVariant] = useState<MusicPlayerVariant>("default");
  const [size, setSize] = useState<MusicPlayerSize>("md");
  const [animated, setAnimated] = useState(true);
  const [showPlaylist, setShowPlaylist] = useState(true);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Segmented
            aria-label={t("播放器样式", "Player variant")}
            value={variant}
            onValueChange={(value) => setVariant(value as MusicPlayerVariant)}
            options={VARIANT_ORDER.map((item) => ({
              value: item,
              label: t(VARIANT_META[item].zh, VARIANT_META[item].en),
            }))}
            wrap
          />
          <Segmented
            aria-label={t("尺寸", "Size")}
            value={size}
            onValueChange={(value) => setSize(value as MusicPlayerSize)}
            options={[
              { value: "sm", label: "sm" },
              { value: "md", label: "md" },
              { value: "lg", label: "lg" },
            ]}
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            <Switch
              size="sm"
              checked={animated}
              onCheckedChange={setAnimated}
              aria-label={t("播放动效", "Play motion")}
            />
            {t("播放动效", "Play motion")}
          </span>
          <span className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            <Switch
              size="sm"
              checked={showPlaylist}
              onCheckedChange={setShowPlaylist}
              aria-label={t("显示播放列表", "Show playlist")}
              disabled={variant === "compact" || variant === "pill"}
            />
            {t("显示播放列表", "Show playlist")}
          </span>
        </div>

        <div className="flex justify-center rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-4">
          <MusicPlayer
            tracks={tracks}
            variant={variant}
            size={size}
            animated={animated}
            showPlaylist={showPlaylist}
            playlistOpen={variant === "card" ? true : playlistOpen}
            onPlaylistOpenChange={setPlaylistOpen}
            expanded={expanded}
            onExpandedChange={setExpanded}
            label={t("音乐播放器预览", "Music player preview")}
          />
        </div>

        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          {t(VARIANT_META[variant].hintZh, VARIANT_META[variant].hintEn)}
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("五种样式一览", "Five variants at a glance")}
        </span>
        <div className="pg-demo-grid">
          {VARIANT_ORDER.map((item, index) => (
            <div key={item} className="flex min-w-0 flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[var(--star-fg-2)]">
                  {t(VARIANT_META[item].zh, VARIANT_META[item].en)}
                </span>
                <Tag size="small" variant="outlined" color="primary">
                  {item}
                </Tag>
              </div>
              <MusicPlayer
                tracks={tracks}
                variant={item}
                defaultIndex={index}
                defaultExpanded={item === "pill"}
                defaultVolume={0.7}
                label={`${t("音乐播放器", "Music player")} · ${item}`}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="pg-demo-grid-sm">
        <div className="flex min-w-0 flex-col gap-2">
          <span className="text-xs font-semibold text-[var(--star-fg-2)]">
            {t("空列表", "Empty list")}
          </span>
          <MusicPlayer
            tracks={[]}
            variant="compact"
            emptyText={t("还没有歌曲", "No tracks yet")}
            label={t("空音乐播放器", "Empty music player")}
          />
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-1.5 rounded-[var(--star-radius-md)] border border-dashed border-[var(--star-border-strong)] p-4">
          <span className="text-sm font-semibold text-[var(--star-fg)]">
            {t("状态全部可受控", "Every state is controllable")}
          </span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
            {t(
              "曲目、播放、进度、音量、静音、循环、随机、播放列表与胶囊展开态都支持受控 / 非受控；传了 src 就走真实 audio，没有 src 时按 duration 模拟推进，方便直接搭原型。",
              "Track index, playback, progress, volume, mute, loop, shuffle, playlist and pill expansion are all controlled or uncontrolled. With src it drives a real audio element; without src it advances by duration so prototypes work out of the box.",
            )}
          </p>
        </div>
      </section>
    </div>
  );
}

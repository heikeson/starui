import { Image } from "@heikeson/starui";
import { useI18n } from "../../i18n";

function poster(from: string, to: string, sun: string, mountain: string, water: string) {
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 640">',
    "<defs>",
    '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">',
    `<stop stop-color="${from}"/>`,
    `<stop offset="1" stop-color="${to}"/>`,
    "</linearGradient>",
    '<linearGradient id="water" x1="0" y1="0" x2="0" y2="1">',
    `<stop stop-color="${water}"/>`,
    '<stop offset="1" stop-color="#0f1b20"/>',
    "</linearGradient>",
    "</defs>",
    '<rect width="960" height="640" fill="url(#sky)"/>',
    `<circle cx="710" cy="156" r="66" fill="${sun}" opacity=".9"/>`,
    `<path d="M0 430 164 270 308 398 462 234 642 420 792 312 960 444V640H0Z" fill="${mountain}"/>`,
    '<path d="M0 470c154-42 288-26 436 4 156 32 304 38 524-10v176H0Z" fill="url(#water)" opacity=".92"/>',
    '<path d="M126 502c92-16 164-12 238 2M584 520c86-18 166-16 252-2" stroke="#ffffff" stroke-opacity=".18" stroke-width="4" stroke-linecap="round"/>',
    "</svg>",
  ].join("");
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const IMAGES = [
  poster("#2f5365", "#d7a27e", "#f5d6a1", "#243842", "#315968"),
  poster("#4f6a64", "#d5c7a5", "#f3e7b7", "#2f4644", "#496967"),
  poster("#5d536b", "#d1a99b", "#f2cda7", "#3c3548", "#695b6c"),
  poster("#304c5a", "#b1c8c6", "#e8e4c4", "#233a40", "#3b6065"),
] as const;

const PRESETS = [
  { size: "xs" as const, label: "xs · 96" },
  { size: "sm" as const, label: "sm · 128" },
  { size: "md" as const, label: "md · 176" },
  { size: "lg" as const, label: "lg · 256" },
];

/** 图片：尺寸自定义、比例 / 边框、失败槽位与新灯箱。 */
export function ImageDemo() {
  const { t } = useI18n();
  const gallery = [
    {
      src: IMAGES[0],
      alt: t("山湖暮色", "Mountain lake at dusk"),
      caption: t("01 · 山湖暮色", "01 · Mountain lake at dusk"),
    },
    {
      src: IMAGES[1],
      alt: t("森林晨雾", "Forest morning mist"),
      caption: t("02 · 森林晨雾", "02 · Forest morning mist"),
    },
    {
      src: IMAGES[2],
      alt: t("峡谷公路", "Canyon road"),
      caption: t("03 · 峡谷公路", "03 · Canyon road"),
    },
    {
      src: IMAGES[3],
      alt: t("海岸晨光", "Coast at dawn"),
      caption: t("04 · 海岸晨光", "04 · Coast at dawn"),
    },
  ] as const;

  return (
    <div className="flex w-full max-w-4xl flex-col gap-4">
      <section className="pg-demo-grid">
        <figure className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-3 shadow-[var(--star-shadow-card)]">
          <Image
            src={IMAGES[0]}
            alt={t("山湖暮色", "Mountain lake at dusk")}
            width="100%"
            height={260}
            preview
            previewImages={gallery}
            previewIndex={0}
            previewCaption={t(
              "自定义 width / height，点击进入可缩放灯箱",
              "Custom width / height; click to open the zoomable lightbox",
            )}
          />
          <figcaption className="mt-3 flex items-center justify-between gap-3 px-1">
            <span className="text-xs font-medium text-[var(--star-fg)]">
              {t("山湖暮色", "Mountain lake at dusk")}
            </span>
            <span className="font-mono text-[10px] text-[var(--star-fg-3)]">100% × 260</span>
          </figcaption>
        </figure>

        <div className="pg-demo-grid-sm">
          <figure className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-3 shadow-[var(--star-shadow-card)]">
            <Image
              src={IMAGES[1]}
              alt={t("森林晨雾", "Forest morning mist")}
              width={168}
              height={112}
              preview
              variant="stamp"
              zoom={1.04}
            />
            <figcaption className="mt-3 text-[10px] text-[var(--star-fg-3)]">
              {t("印章边框 · 168 × 112", "Stamp frame · 168 × 112")}
            </figcaption>
          </figure>
          <figure className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-3 shadow-[var(--star-shadow-card)]">
            <Image
              src={IMAGES[2]}
              alt={t("峡谷公路", "Canyon road")}
              ratio="4 / 3"
              size="sm"
              variant="plain"
              className="mx-auto"
            />
            <figcaption className="mt-3 text-[10px] text-[var(--star-fg-3)]">size=sm · ratio 4/3</figcaption>
          </figure>
        </div>
      </section>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Gallery
            </p>
            <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
              {t("灯箱多图切换", "Lightbox gallery")}
            </h3>
          </div>
          <span className="text-[11px] text-[var(--star-fg-3)]">
            {t(
              "点击任意一张，灯箱内 ← → 或按钮循环切换",
              "Click any image; cycle in the lightbox with ← → or the buttons",
            )}
          </span>
        </div>
        <div className="pg-demo-grid-xs mt-5">
          {gallery.map((item, index) => (
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              ratio="4 / 3"
              preview
              previewImages={gallery}
              previewIndex={index}
              variant="frame"
              className="w-full"
            />
          ))}
        </div>
      </section>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Size presets
            </p>
            <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
              {t("尺寸预设", "Size presets")}
            </h3>
          </div>
          <span className="text-[11px] text-[var(--star-fg-3)]">
            {t("width / height / size 三者可组合", "width / height / size can be combined")}
          </span>
        </div>
        <div className="mt-5 flex flex-wrap items-end gap-5">
          {PRESETS.map(({ size, label }, index) => (
            <div key={size} className="flex flex-col items-center gap-2">
              <Image
                src={IMAGES[index]}
                alt={label}
                size={size}
                ratio="4 / 3"
                variant="frame"
              />
              <span className="font-mono text-[10px] text-[var(--star-fg-3)]">{label}</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-2">
            <Image
              src={IMAGES[3]}
              alt={t("自定义尺寸", "Custom size")}
              width={120}
              height={120}
              radius="var(--star-radius-full)"
              variant="plain"
            />
            <span className="font-mono text-[10px] text-[var(--star-fg-3)]">120 × 120</span>
          </div>
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-4 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 shadow-[var(--star-shadow-card)]">
        <Image src="/not-exist.png" alt={t("加载失败的示例", "Failed to load example")} width={96} height={72} />
        <Image
          src="/not-exist.png"
          alt={t("自定义失败占位", "Custom error fallback")}
          width={112}
          height={72}
          fallback={<span className="text-xs">{t("图片走丢了", "Image not found")}</span>}
        />
        <p className="max-w-sm text-xs leading-relaxed text-[var(--star-fg-3)]">
          {t(
            "失败态保留占位尺寸；灯箱内支持滚轮 / 按钮缩放、双击 1×↔2×、拖拽平移与 Esc 关闭。",
            "The error state keeps the placeholder size; the lightbox supports wheel / button zoom, double-click 1×↔2×, drag to pan and Esc to close.",
          )}
        </p>
      </section>
    </div>
  );
}

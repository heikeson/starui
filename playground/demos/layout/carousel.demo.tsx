import { Carousel } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 轮播：悬停暂停自动播放，箭头 / 圆点 / 方向键都能换页。 */
export function CarouselDemo() {
  const { t } = useI18n();
  const slides = [
    { title: t("第一页", "Page one"), tone: "var(--star-primary-soft)" },
    { title: t("第二页", "Page two"), tone: "var(--star-surface-2)" },
    { title: t("第三页", "Page three"), tone: "var(--star-warning-soft)" },
  ];

  return (
    <div className="flex flex-col gap-5">
      <Carousel autoPlay interval={3200} draggable className="w-full max-w-xl">
        {slides.map((slide) => (
          <div
            key={slide.title}
            className="grid h-40 place-items-center text-sm font-medium text-[var(--star-fg-2)]"
            style={{ background: slide.tone }}
          >
            {slide.title}
          </div>
        ))}
      </Carousel>

      <div className="pg-demo-grid items-start">
        <Carousel effect="fade" showArrows={false} label={t("淡入轮播", "Fade carousel")}>
          {slides.map((slide) => (
            <div
              key={slide.title}
              className="grid h-32 place-items-center text-sm font-medium text-[var(--star-fg-2)]"
              style={{ background: slide.tone }}
            >
              fade · {slide.title}
            </div>
          ))}
        </Carousel>
        <Carousel orientation="vertical" className="h-40">
          {slides.map((slide) => (
            <div
              key={slide.title}
              className="grid h-full place-items-center text-sm font-medium text-[var(--star-fg-2)]"
              style={{ background: slide.tone }}
            >
              vertical · {slide.title}
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
}

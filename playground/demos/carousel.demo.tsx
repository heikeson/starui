import { Carousel } from "@heikeson/starui";

const SLIDES = [
  { title: "第一页", tone: "var(--star-primary-soft)" },
  { title: "第二页", tone: "var(--star-surface-2)" },
  { title: "第三页", tone: "var(--star-warning-soft)" },
];

/** 轮播：悬停暂停自动播放，箭头 / 圆点 / 方向键都能换页。 */
export function CarouselDemo() {
  return (
    <Carousel autoPlay interval={3200} className="w-full max-w-xl">
      {SLIDES.map((slide) => (
        <div
          key={slide.title}
          className="grid h-40 place-items-center text-sm font-medium text-[var(--star-fg-2)]"
          style={{ background: slide.tone }}
        >
          {slide.title}
        </div>
      ))}
    </Carousel>
  );
}

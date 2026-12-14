import { BlurFade } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 模糊淡入：列表按 delay 错峰入场。 */
export function BlurFadeDemo() {
  const { t } = useI18n();
  const steps = [
    {
      title: t("进入视口", "Enter viewport"),
      desc: t("IntersectionObserver 触发，once 默认只播一次。", "IntersectionObserver triggers it; with once, it plays only once by default."),
    },
    {
      title: t("模糊淡入", "Blur fade-in"),
      desc: t("opacity、translateY、blur 三个属性一起过渡。", "opacity, translateY and blur transition together."),
    },
    {
      title: t("错峰", "Stagger"),
      desc: t("delay 逐条递增，列表入场才有节奏。", "delay increases per item so the list enters with rhythm."),
    },
    {
      title: t("可关", "Optional"),
      desc: t("系统要求减弱动效时直接显示，不做过渡。", "Shown immediately without transition when reduced motion is requested."),
    },
  ];

  return (
    <div className="flex flex-col gap-3">
      {steps.map((step, index) => (
        <BlurFade
          key={step.title}
          delay={index * 120}
          className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4"
        >
          <span className="text-sm font-medium text-[var(--star-fg)]">{step.title}</span>
          <p className="mt-1 text-xs leading-relaxed text-[var(--star-fg-2)]">{step.desc}</p>
        </BlurFade>
      ))}

      <div className="pg-demo-grid-sm">
        {(["down", "left", "right"] as const).map((direction, index) => (
          <BlurFade key={direction} direction={direction} delay={index * 100} className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] p-4 text-sm">
            direction={direction}
          </BlurFade>
        ))}
      </div>
    </div>
  );
}

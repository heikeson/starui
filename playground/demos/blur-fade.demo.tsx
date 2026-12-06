import { BlurFade } from "@heikeson/starui";

const STEPS = [
  { title: "进入视口", desc: "IntersectionObserver 触发，once 默认只播一次。" },
  { title: "模糊淡入", desc: "opacity、translateY、blur 三个属性一起过渡。" },
  { title: "错峰", desc: "delay 逐条递增，列表入场才有节奏。" },
  { title: "可关", desc: "系统要求减弱动效时直接显示，不做过渡。" },
];

/** 模糊淡入：列表按 delay 错峰入场。 */
export function BlurFadeDemo() {
  return (
    <div className="flex flex-col gap-3">
      {STEPS.map((step, index) => (
        <BlurFade
          key={step.title}
          delay={index * 120}
          className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4"
        >
          <span className="text-sm font-medium text-[var(--star-fg)]">{step.title}</span>
          <p className="mt-1 text-xs leading-relaxed text-[var(--star-fg-2)]">{step.desc}</p>
        </BlurFade>
      ))}

      <div className="grid gap-3 sm:grid-cols-3">
        {(["down", "left", "right"] as const).map((direction, index) => (
          <BlurFade key={direction} direction={direction} delay={index * 100} className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] p-4 text-sm">
            direction={direction}
          </BlurFade>
        ))}
      </div>
    </div>
  );
}

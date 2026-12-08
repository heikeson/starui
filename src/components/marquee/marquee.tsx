"use client";

import { useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { useInView } from "../../hooks";
import { cn } from "../../lib/cn";

/** 跑马灯属性 */
export interface MarqueeProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** 内容：同一份内容会被复制成多个副本首尾相接 */
  children: ReactNode;
  /** 走完一份内容的秒数，越大越慢，默认 24 */
  duration?: number;
  /** 语义速度；传了以后覆盖 duration */
  speed?: "slow" | "normal" | "fast";
  /** 外观：默认 / 渐变文字 */
  variant?: "default" | "gradient";
  /** 反向滚动（右往左 / 下往上），默认 false */
  reverse?: boolean;
  /** 悬停或聚焦时暂停，默认 true */
  pauseOnHover?: boolean;
  /** 两侧渐隐遮罩，默认 true */
  fade?: boolean;
  /** 纵向滚动，默认 false */
  vertical?: boolean;
  /** 副本数量，默认 2；内容很窄时可加到 3 ~ 4 填满容器 */
  repeat?: number;
  /** 间距，默认 1.5rem */
  gap?: string;
  /** 是否滚动，默认 true；传 false 时静态排开 */
  animated?: boolean;
}

/**
 * 跑马灯
 * 内容复制成多份并排，每份各走自己宽度（`translateX(-100%)`），因此接缝处没有跳变；
 * 位移只走 transform，不触发重排。系统要求减弱动效时由 `base/animations.css` 压平。
 * @param props 内容、速度、方向与动画开关
 * @returns 滚动容器
 */
export function Marquee({
  className,
  children,
  duration = 24,
  speed,
  variant = "default",
  reverse = false,
  pauseOnHover = true,
  fade = true,
  vertical = false,
  repeat = 2,
  gap = "1.5rem",
  animated = true,
  style,
  ...props
}: MarqueeProps) {
  const copies = Math.max(2, repeat);
  const resolvedDuration = speed === "slow" ? 40 : speed === "fast" ? 12 : speed === "normal" ? 24 : duration;
  const ref = useRef<HTMLDivElement>(null);
  // 循环动画不做无谓耗电：滚出视口就暂停
  const inView = useInView(ref, { once: false, rootMargin: "0px", threshold: 0 });

  return (
    <div
      ref={ref}
      data-star-marquee=""
      data-star-motion=""
      data-offscreen={String(!inView)}
      data-reverse={String(reverse)}
      data-pause={String(pauseOnHover)}
      data-fade={String(fade)}
      data-vertical={String(vertical)}
      data-animated={String(animated)}
      data-variant={variant}
      className={cn(
        "flex overflow-hidden",
        vertical ? "flex-col" : "flex-row",
        animated && "select-none",
        variant === "gradient" &&
          "bg-[linear-gradient(90deg,var(--star-fg),var(--star-primary),var(--star-fg))] bg-clip-text text-transparent",
        className,
      )}
      style={
        {
          "--star-marquee-gap": gap,
          "--star-marquee-duration": `${resolvedDuration}s`,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {Array.from({ length: copies }, (_, index) => (
        <div
          key={index}
          aria-hidden={index > 0 ? true : undefined}
          data-star-marquee-copy=""
          className={cn(
            "flex shrink-0",
            vertical
              ? "flex-col gap-[var(--star-marquee-gap)] pb-[var(--star-marquee-gap)]"
              : "flex-row items-center gap-[var(--star-marquee-gap)] pr-[var(--star-marquee-gap)]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

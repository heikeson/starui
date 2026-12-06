"use client";

import { useRef, type HTMLAttributes } from "react";
import { useInView } from "../../hooks/use-in-view";
import { cn } from "../../lib/cn";
import { prefersReducedMotion } from "../../lib/reduced-motion";

/** 模糊淡入属性 */
export interface BlurFadeProps extends HTMLAttributes<HTMLDivElement> {
  /** 延迟（毫秒），默认 0 */
  delay?: number;
  /** 时长（毫秒），默认 500 */
  duration?: number;
  /** 起始位移（px），默认 12 */
  offset?: number;
  /** 起始模糊（px），默认 8 */
  blur?: number;
  /** 只播放一次，默认 true */
  once?: boolean;
  /** 是否播放动画，默认 true；传 false 时直接显示 */
  animated?: boolean;
  /** 入场方向，默认 up */
  direction?: "up" | "down" | "left" | "right";
}

/**
 * 模糊淡入
 * 元素进入视口后从「模糊 + 下移 + 透明」过渡到原位；系统要求减弱动效时直接显示。
 * @param props 延迟、时长、位移、模糊与原生 div 属性
 * @returns 包装元素
 */
export function BlurFade({
  className,
  children,
  delay = 0,
  duration = 500,
  offset = 12,
  blur = 8,
  once = true,
  animated = true,
  direction = "up",
  style,
  ...props
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once });
  const show = !animated || inView || prefersReducedMotion();

  return (
    <div
      ref={ref}
      data-star-motion=""
      data-direction={direction}
      className={cn(
        animated && "transition-[opacity,transform,filter] ease-[var(--star-ease-out)]",
        className,
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        opacity: show ? 1 : 0,
        transform: show
          ? "none"
          : direction === "up"
            ? `translateY(${offset}px)`
            : direction === "down"
              ? `translateY(-${offset}px)`
              : direction === "left"
                ? `translateX(${offset}px)`
                : `translateX(-${offset}px)`,
        filter: show ? "blur(0px)" : `blur(${blur}px)`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

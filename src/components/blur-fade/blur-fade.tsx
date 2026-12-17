"use client";

import { useEffect, useRef, useState, type HTMLAttributes } from "react";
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
  // 「减弱动效」只能在挂载后读：服务端拿不到这个偏好，渲染期读会造成水合不一致
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    setReduce(prefersReducedMotion());
  }, []);
  const show = !animated || inView || reduce;
  const horizontal = direction === "left" || direction === "right";

  return (
    <div
      ref={ref}
      data-star-blur-fade=""
      data-star-motion=""
      data-direction={direction}
      className={cn(
        animated && "transition-[opacity,transform,filter,clip-path] ease-[var(--star-ease-out)]",
        className,
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        opacity: show ? 1 : 0,
        // 横向方向用 clip-path 揭开，避免整块平移在窄容器里短暂撑出横向滚动
        transform: show
          ? "none"
          : horizontal
            ? "none"
            : direction === "up"
              ? `translateY(${offset}px)`
              : `translateY(-${offset}px)`,
        clipPath: show
          ? "none"
          : direction === "left"
            ? `inset(0 0 0 ${offset}px)`
            : direction === "right"
              ? `inset(0 ${offset}px 0 0)`
              : "none",
        // 结束时回到 none：blur(0px) 也会常驻一个滤镜层，并让 fixed 后代盯在这个节点上
        filter: show || blur <= 0 ? "none" : `blur(${blur}px)`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

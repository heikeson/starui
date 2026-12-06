"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
} from "react";
import { useInView } from "../../hooks";
import { cn } from "../../lib/cn";
import { STAGGER_MAX_DELAY } from "../../lib/motion";

/** 错峰入场属性 */
export interface StaggerProps extends HTMLAttributes<HTMLDivElement> {
  /** 相邻两项的间隔毫秒，默认 60 */
  step?: number;
  /** 整体起始延迟，默认 0 */
  delay?: number;
  /** 单项过渡时长，默认 360 */
  duration?: number;
  /** 起始下移距离（px），默认 10 */
  offset?: number;
  /** 起始模糊（px），默认 0；传 4 ~ 8 会从模糊里浮出来，代价是每帧重绘 */
  blur?: number;
  /** 只在首次进入视口时播放，默认 true */
  once?: boolean;
  /** 是否播放动画，默认 true；传 false 时直接显示 */
  animated?: boolean;
  /** 入场形态，默认 fade-up */
  variant?: "fade-up" | "fade-in" | "scale";
}

/**
 * 错峰入场
 * 直接子元素按顺序延迟淡入上移；延迟写在每个子元素的 `transition-delay` 上，
 * 因此子元素可以是任意组件，不需要包一层容器。进入视口才播放。
 * @param props 间隔、时长、位移与动画开关
 * @returns 容器元素
 */
export function Stagger({
  className,
  children,
  step = 60,
  delay = 0,
  duration = 360,
  offset = 10,
  blur = 0,
  once = true,
  animated = true,
  variant = "fade-up",
  style,
  ...props
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once });
  const show = !animated || inView;

  const items = Children.toArray(children).map((child, index) => {
    if (!isValidElement(child)) return child;
    const element = child as ReactElement<{ style?: CSSProperties }>;
    // 总延迟封顶：列表很长时后面的元素不再继续加延迟，否则整组要等一秒以上
    const itemDelay = Math.min(delay + index * step, STAGGER_MAX_DELAY);

    return cloneElement(element, {
      style: {
        transitionDelay: `${itemDelay}ms`,
        ...element.props.style,
      },
    });
  });

  return (
    <div
      ref={ref}
      data-star-stagger=""
      data-star-motion=""
      data-state={show ? "in" : "out"}
      data-animated={String(animated)}
      data-variant={variant}
      className={cn(className)}
      style={
        {
          "--star-stagger-duration": `${duration}ms`,
          "--star-stagger-offset": `${offset}px`,
          // 只有显式要模糊时才写变量，避免每个子元素都挂一层滤镜
          ...(blur > 0 ? { "--star-stagger-filter": `blur(${blur}px)` } : null),
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {items}
    </div>
  );
}

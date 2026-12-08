"use client";

import { useEffect, useRef, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "../../lib/cn";
import { prefersReducedMotion } from "../../lib/reduced-motion";

/** 磁吸属性 */
export interface MagneticProps extends HTMLAttributes<HTMLDivElement> {
  /** 吸附强度：预设三档或 0 ~ 1 数值，默认 medium */
  strength?: number | "weak" | "medium" | "strong";
  /** 是否播放磁吸动画，默认 true */
  animated?: boolean;
}

/**
 * 磁吸
 * 指针靠近时把子元素朝指针方向拉近，移出后归位；系统要求减弱动效时不动。
 * @param props 吸附强度与原生 div 属性
 * @returns 包装元素
 */
export function Magnetic({
  className,
  children,
  strength = "medium",
  animated = true,
  ...props
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const resolvedStrength =
    typeof strength === "number"
      ? strength
      : strength === "weak"
        ? 0.15
        : strength === "strong"
          ? 0.6
          : 0.35;

  useEffect(
    () => () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current;
    if (!element || !animated || prefersReducedMotion()) return;

    const rect = element.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * resolvedStrength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * resolvedStrength;

    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      element.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    });
  }

  function handlePointerLeave() {
    const element = ref.current;
    if (!element) return;
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    element.style.transform = "";
  }

  return (
    <div
      ref={ref}
      data-star-magnetic=""
      data-star-motion=""
      data-strength={String(strength)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "inline-block transition-transform duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

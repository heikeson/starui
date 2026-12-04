"use client";

import { useEffect, useRef, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "../../lib/cn";
import { prefersReducedMotion } from "../../lib/reduced-motion";

/** 磁吸属性 */
export interface MagneticProps extends HTMLAttributes<HTMLDivElement> {
  /** 吸附强度（0 ~ 1），默认 0.35 */
  strength?: number;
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
  strength = 0.35,
  animated = true,
  ...props
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);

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
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;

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
      data-star-motion=""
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

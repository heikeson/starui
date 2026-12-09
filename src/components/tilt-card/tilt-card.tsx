"use client";

import { useEffect, useRef, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "../../lib/cn";
import { prefersReducedMotion } from "../../lib/reduced-motion";

/** 3D 倾斜卡片属性 */
export interface TiltCardProps extends HTMLAttributes<HTMLDivElement> {
  /** 最大倾斜角度（度），默认 10 */
  maxTilt?: number;
  /** 透视距离（px），默认 900 */
  perspective?: number;
  /** 悬停时的放大倍数，默认 1.02 */
  scale?: number;
  /** 是否叠加跟随指针的高光，默认 true */
  glare?: boolean;
  /** 高光幅度，默认 medium */
  glareIntensity?: "subtle" | "medium" | "strong";
  /** 是否播放倾斜动画，默认 true */
  animated?: boolean;
}

/**
 * 3D 倾斜卡片
 * 指针在卡片上移动时按偏移量做 rotateX / rotateY，移出后回正；系统要求减弱动效时保持静止。
 * @param props 倾斜幅度、透视、缩放与原生 div 属性
 * @returns 卡片容器
 */
export function TiltCard({
  className,
  children,
  maxTilt = 10,
  perspective = 900,
  scale = 1.02,
  glare = true,
  glareIntensity = "medium",
  animated = true,
  ...props
}: TiltCardProps) {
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
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      const rotateX = (0.5 - py) * 2 * maxTilt;
      const rotateY = (px - 0.5) * 2 * maxTilt;
      element.style.transform = `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${scale})`;
      element.style.setProperty("--star-tilt-x", `${(px * 100).toFixed(1)}%`);
      element.style.setProperty("--star-tilt-y", `${(py * 100).toFixed(1)}%`);
      element.style.setProperty("--star-tilt-glare", "1");
      element.style.setProperty(
        "--star-tilt-glare-alpha",
        glareIntensity === "subtle" ? "0.16" : glareIntensity === "strong" ? "0.46" : "0.3",
      );
      element.dataset.tilted = "true";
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
    element.style.setProperty("--star-tilt-glare", "0");
    delete element.dataset.tilted;
  }

  return (
    <div
      ref={ref}
      data-star-tilt-card=""
      data-star-motion=""
      data-glare={String(glare)}
      data-glare-intensity={glareIntensity}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative rounded-[var(--star-radius-lg)] border border-[var(--star-border)]",
        "bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
        "transition-transform duration-[var(--star-duration-slow)] ease-[var(--star-ease-spring)]",
        "data-[tilted=true]:transition-none",
        className,
      )}
      {...props}
    >
      {children}
      {glare ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-[var(--star-tilt-glare,0)] transition-opacity duration-[var(--star-duration)]"
          style={{
            background:
              "radial-gradient(18rem circle at var(--star-tilt-x, 50%) var(--star-tilt-y, 50%), rgb(var(--star-sheen-rgb) / var(--star-tilt-glare-alpha, 0.3)), transparent 70%)",
          }}
        />
      ) : null}
    </div>
  );
}

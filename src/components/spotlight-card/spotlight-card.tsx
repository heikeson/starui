"use client";

import { useRef, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "../../lib/cn";
import { prefersReducedMotion } from "../../lib/reduced-motion";

/** 聚光卡片属性 */
export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  /** 聚光颜色，默认 var(--star-primary) */
  color?: string;
  /** 聚光半径（px），默认 320 */
  radius?: number;
  /** 聚光强度，默认 medium */
  intensity?: "subtle" | "medium" | "strong";
  /** 是否启用聚光，默认 true；传 false 时退化为普通卡片 */
  animated?: boolean;
}

/**
 * 聚光卡片
 * 指针移动时在卡片表面叠一层跟随的径向光斑，移出后淡出；不占 JS 状态重绘，只有两个 CSS 变量在变。
 * @param props 聚光颜色、半径与原生 div 属性
 * @returns 卡片容器
 */
export function SpotlightCard({
  className,
  children,
  color = "var(--star-primary)",
  radius = 320,
  intensity = "medium",
  animated = true,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current;
    if (!element || !animated || prefersReducedMotion()) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--star-spot-x", `${(event.clientX - rect.left).toFixed(1)}px`);
    element.style.setProperty("--star-spot-y", `${(event.clientY - rect.top).toFixed(1)}px`);
    element.dataset.spot = "true";
  }

  function handlePointerLeave() {
    const element = ref.current;
    if (!element) return;
    delete element.dataset.spot;
  }

  return (
    <div
      ref={ref}
      data-star-spotlight-card=""
      data-star-motion=""
      data-intensity={intensity}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "group relative overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)]",
        "bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
        className,
      )}
      {...props}
    >
      {animated ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[var(--star-duration)] ease-[var(--star-ease-standard)] group-data-[spot=true]:opacity-100 group-data-[spot=true]:duration-[var(--star-duration-slow)]"
          style={{
            background: `radial-gradient(${radius}px circle at var(--star-spot-x, 50%) var(--star-spot-y, 50%), color-mix(in oklab, ${color} ${intensity === "subtle" ? "14" : intensity === "strong" ? "38" : "24"}%, transparent), transparent 70%)`,
          }}
        />
      ) : null}
      <div className="relative">{children}</div>
    </div>
  );
}

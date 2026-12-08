"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { prefersReducedMotion } from "../../lib/reduced-motion";

/** 光标形态 */
export type CursorVariant = "dot" | "ring" | "underline" | "crosshair";

/** 光标尺寸 */
export type CursorSize = "sm" | "md" | "lg";

/** 光标属性 */
export interface CursorProps {
  /** 形态，默认 ring */
  variant?: CursorVariant;
  /** 尺寸，默认 md */
  size?: CursorSize;
  /** 拖尾，默认 off */
  trail?: "on" | "off";
  /** 混合模式 */
  blendMode?: "normal" | "difference";
  /** 额外类名 */
  className?: string;
}

const SIZE_PX: Record<CursorSize, number> = { sm: 10, md: 18, lg: 28 };
const TRAIL_COUNT = 5;

/**
 * 自定义光标
 * 指针移动经 rAF 合帧，只更新 transform；触屏与减弱动效下自动不渲染。
 * @param props 形态、尺寸、拖尾与混合模式
 * @returns 覆盖层光标
 */
export function Cursor({
  variant = "ring",
  size = "md",
  trail = "off",
  blendMode = "normal",
  className,
}: CursorProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const pointsRef = useRef(Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 })));
  const [enabled, setEnabled] = useState(false);
  const px = SIZE_PX[size];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    setEnabled(!coarse && !prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dots = Array.from(
      rootRef.current?.querySelectorAll<HTMLElement>("[data-star-cursor-dot]") ?? [],
    );

    function move(event: PointerEvent) {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        const points = pointsRef.current;
        points[0] = { x: event.clientX, y: event.clientY };
        for (let index = 1; index < points.length; index += 1) {
          points[index] = {
            x: points[index].x + (points[index - 1].x - points[index].x) * 0.35,
            y: points[index].y + (points[index - 1].y - points[index].y) * 0.35,
          };
        }
        dots.forEach((dot, index) => {
          const point = points[index] ?? points[0];
          dot.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%)`;
        });
      });
    }

    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  const count = trail === "on" ? TRAIL_COUNT : 1;
  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-star-cursor=""
      data-variant={variant}
      className={cn(
        "pointer-events-none fixed inset-0 z-[100]",
        blendMode === "difference" && "mix-blend-difference",
        className,
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          data-star-cursor-dot=""
          className={cn(
            "fixed left-0 top-0 block",
            variant === "dot" && "rounded-full bg-[var(--star-primary)]",
            variant === "ring" &&
              "rounded-full border border-[var(--star-primary)] bg-transparent",
            variant === "underline" && "h-0.5 rounded-full bg-[var(--star-primary)]",
            variant === "crosshair" && "bg-transparent",
            index > 0 && "opacity-20",
          )}
          style={{
            width: variant === "underline" ? px * 1.6 : px,
            height: variant === "underline" ? 2 : px,
          }}
        >
          {variant === "crosshair" ? (
            <svg viewBox="0 0 24 24" width={px} height={px} fill="none" stroke="currentColor">
              <path d="M12 3v18M3 12h18" />
            </svg>
          ) : null}
        </span>
      ))}
    </div>
  );
}

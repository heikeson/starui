"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { prefersReducedMotion } from "../../lib/reduced-motion";
import { ScopedPortal } from "../portal";

/** 光标形态 */
export type CursorVariant = "dot" | "ring" | "underline" | "crosshair";

/** 光标尺寸 */
export type CursorSize = "sm" | "md" | "lg";

/** 光标属性 */
export interface CursorProps {
  /** 形态，默认 ring */
  variant?: CursorVariant;
  /** 尺寸，默认 md；传数字按 px 尺寸自定义 */
  size?: CursorSize | number;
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
  const pointerRef = useRef({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);
  const px = typeof size === "number" ? size : SIZE_PX[size];
  const count = trail === "on" ? TRAIL_COUNT : 1;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    setEnabled(!coarse && !prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!enabled) return;
    // 光标点在 ScopedPortal 宿主挂载后才出现，首帧可能还查不到，按数量补收一次。
    // last 记录已写入的坐标，避免每帧重复写同样的 transform。
    let dots: HTMLElement[] = [];
    let last: Float32Array | null = null;
    function collect() {
      dots = Array.from(
        rootRef.current?.querySelectorAll<HTMLElement>("[data-star-cursor-dot]") ?? [],
      );
      last = new Float32Array(dots.length * 2).fill(Number.NaN);
    }
    collect();

    function schedule() {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        paint();
      });
    }

    function paint() {
      if (!dots.length || !last) return;
      if (dots.length !== count) collect();

      const points = pointsRef.current;
      const target = pointerRef.current;
      points[0].x = target.x;
      points[0].y = target.y;

      // 只有拖尾需要继续追帧；单点模式下指针停下即停帧
      let settling = false;
      for (let index = 1; index < points.length; index += 1) {
        const point = points[index];
        const previous = points[index - 1];
        const nextX = point.x + (previous.x - point.x) * 0.35;
        const nextY = point.y + (previous.y - point.y) * 0.35;
        if (!settling && (Math.abs(nextX - point.x) > 0.05 || Math.abs(nextY - point.y) > 0.05)) {
          settling = true;
        }
        point.x = nextX;
        point.y = nextY;
      }

      for (let index = 0; index < dots.length; index += 1) {
        const point = points[index] ?? points[0];
        const lastX = last[index * 2];
        const lastY = last[index * 2 + 1];
        if (Math.abs(point.x - lastX) < 0.1 && Math.abs(point.y - lastY) < 0.1) continue;
        dots[index].style.transform =
          `translate3d(${point.x.toFixed(2)}px, ${point.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
        last[index * 2] = point.x;
        last[index * 2 + 1] = point.y;
      }

      if (count > 1 && settling) schedule();
    }

    function move(event: PointerEvent) {
      // 一帧内可能来多个事件，只记最新坐标，避免丢掉最后一段位移
      pointerRef.current.x = event.clientX;
      pointerRef.current.y = event.clientY;
      if (dots.length !== count) collect();
      schedule();
    }

    // 指针离开文档时把光标收走，避免停在边缘变成「卡住的点」
    function leave() {
      pointerRef.current.x = -100;
      pointerRef.current.y = -100;
      schedule();
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };
  }, [count, enabled, trail]);

  if (!enabled) return null;

  // 挂到 body：祖先上的 transform / filter 会成为 fixed 的包含块，导致光标整体偏移
  return (
    <ScopedPortal>
      <div
        ref={rootRef}
        aria-hidden="true"
        data-star-cursor=""
        data-variant={variant}
        className={cn(
          "pointer-events-none fixed inset-0 z-[var(--star-z-cursor)]",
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
              // 合到独立图层，指针移动只走合成，不触发重排
              willChange: "transform",
              contain: "layout style",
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
    </ScopedPortal>
  );
}

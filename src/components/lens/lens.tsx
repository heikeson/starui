"use client";

import {
  useCallback,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { clamp } from "../../lib/math";

/** 镜片位置 */
export interface LensPosition {
  /** 相对容器左边的像素 */
  x: number;
  /** 相对容器顶部的像素 */
  y: number;
}

/** 放大镜属性 */
export interface LensProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** 被放大的内容，通常是单张图片；会被渲染两份，需保持纯展示 */
  children: ReactNode;
  /** 放大倍数，默认 1.6，最小按 1.05 处理 */
  zoomFactor?: number;
  /** 镜片直径，默认 180 */
  lensSize?: number;
  /** 始终显示镜片，适合做固定位置的效果图 */
  isStatic?: boolean;
  /** 静态或初始位置 */
  position?: LensPosition;
  /** 未悬停时的默认位置 */
  defaultPosition?: LensPosition;
  /** 是否禁用 */
  disabled?: boolean;
  /** 激活状态变化回调 */
  onActiveChange?: (active: boolean) => void;
  /** 无障碍名称，默认「放大镜区域」 */
  ariaLabel?: string;
  /** 淡入淡出时长（毫秒），默认 160 */
  duration?: number;
}

const KEY_STEP = 18;

/**
 * 放大镜
 * 指针在容器内移动时，用一个圆形裁切的副本按 `zoomFactor` 放大，
 * 镜片位置与放大原点同步，边缘不会出现错位。键盘聚焦后可用方向键移动、
 * Esc 关闭；触屏按下即激活。减弱动效时只保留位置变化，不做缩放过渡。
 * @param props 内容、倍数、镜片尺寸与位置
 * @returns 带镜片的容器
 */
export function Lens({
  children,
  zoomFactor = 1.6,
  lensSize = 180,
  isStatic = false,
  position,
  defaultPosition,
  disabled = false,
  onActiveChange,
  ariaLabel = "放大镜区域",
  duration = 160,
  className,
  onPointerMove,
  onPointerLeave,
  onPointerDown,
  onKeyDown,
  ...props
}: LensProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(isStatic);
  const [point, setPoint] = useState<LensPosition>(position ?? defaultPosition ?? { x: 0, y: 0 });
  const reduce = useReducedMotion();

  const zoom = Math.max(1.05, zoomFactor);
  const radius = Math.max(24, lensSize) / 2;

  const updateActive = useCallback(
    (next: boolean) => {
      setActive((prev) => {
        if (prev === next) return prev;
        onActiveChange?.(next);
        return next;
      });
    },
    [onActiveChange],
  );

  const moveTo = useCallback((clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Number.isFinite(clientX) ? clientX : rect.left + rect.width / 2;
    const y = Number.isFinite(clientY) ? clientY : rect.top + rect.height / 2;
    setPoint({
      x: clamp(x - rect.left, 0, rect.width),
      y: clamp(y - rect.top, 0, rect.height),
    });
  }, []);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    onPointerMove?.(event);
    if (disabled || isStatic) return;
    if (!active) updateActive(true);
    moveTo(event.clientX, event.clientY);
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    onPointerLeave?.(event);
    if (isStatic) return;
    updateActive(false);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    onPointerDown?.(event);
    if (disabled) return;
    updateActive(true);
    moveTo(event.clientX, event.clientY);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (disabled || event.defaultPrevented) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    if (event.key === "Escape") {
      event.preventDefault();
      updateActive(false);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      updateActive(!active);
      return;
    }
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;

    event.preventDefault();
    const start =
      active || !defaultPosition
        ? point
        : defaultPosition;
    const next = {
      x: Math.min(
        Math.max(start.x + (event.key === "ArrowLeft" ? -KEY_STEP : event.key === "ArrowRight" ? KEY_STEP : 0), 0),
        rect.width,
      ),
      y: Math.min(
        Math.max(start.y + (event.key === "ArrowUp" ? -KEY_STEP : event.key === "ArrowDown" ? KEY_STEP : 0), 0),
        rect.height,
      ),
    };
    setPoint(next);
    updateActive(true);
  }

  const visible = !disabled && (isStatic || active);
  const focusPoint = position ?? point;
  const originX = isStatic ? focusPoint.x : point.x;
  const originY = isStatic ? focusPoint.y : point.y;

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={ariaLabel}
      tabIndex={disabled ? -1 : 0}
      data-star-lens=""
      data-star-motion=""
      data-active={String(visible)}
      data-disabled={String(disabled)}
      className={cn(
        "relative isolate overflow-hidden rounded-[var(--star-radius-lg)] outline-none",
        "focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
        disabled ? "cursor-default" : "cursor-zoom-in",
        className,
      )}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}

      <div
        aria-hidden="true"
        data-star-lens-zoom=""
        className={cn(
          "pointer-events-none absolute inset-0 z-20",
          !reduce && "transition-opacity ease-[var(--star-ease-out)]",
        )}
        style={{
          opacity: visible ? 1 : 0,
          transitionDuration: reduce ? "0ms" : `${duration}ms`,
          clipPath: `circle(${radius}px at ${originX}px ${originY}px)`,
          WebkitClipPath: `circle(${radius}px at ${originX}px ${originY}px)`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: `${originX}px ${originY}px`,
          }}
        >
          {children}
        </div>
      </div>

      <div
        aria-hidden="true"
        data-star-lens-ring=""
        className={cn(
          "pointer-events-none absolute z-30 rounded-[var(--star-radius-full)]",
          "border border-[var(--star-primary)]/55 ring-1 ring-[var(--star-surface)]/70",
          "shadow-[0_8px_24px_-12px_rgb(var(--star-shade-rgb)/0.45)]",
          !reduce && "transition-[opacity,transform] ease-[var(--star-ease-out)]",
        )}
        style={{
          left: originX - radius,
          top: originY - radius,
          width: radius * 2,
          height: radius * 2,
          opacity: visible ? 1 : 0,
          transform: visible ? "scale(1)" : "scale(0.92)",
          transitionDuration: reduce ? "0ms" : `${duration}ms`,
        }}
      />
    </div>
  );
}

"use client";

import { useId, type CSSProperties, type SVGProps } from "react";
import { cn } from "../../lib/cn";

/** 点阵颜色 */
export type DotPatternTone = "default" | "primary" | "muted";

/** 点阵背景属性 */
export interface DotPatternProps
  extends Omit<SVGProps<SVGSVGElement>, "width" | "height"> {
  /** 横向间距，默认 16 */
  width?: number;
  /** 纵向间距，默认 16 */
  height?: number;
  /** 点的横向偏移，默认 1 */
  cx?: number;
  /** 点的纵向偏移，默认 1 */
  cy?: number;
  /** 点的半径，默认 1 */
  cr?: number;
  /** 整层横向位移，默认 0 */
  x?: number;
  /** 整层纵向位移，默认 0 */
  y?: number;
  /** 呼吸光晕，默认关闭 */
  glow?: boolean;
  /** 中心到边缘渐隐，默认开启 */
  fade?: boolean;
  /** 颜色，默认 default */
  tone?: DotPatternTone;
}

const TONE_CLASS: Record<DotPatternTone, string> = {
  default: "text-[var(--star-border-strong)]",
  primary: "text-[var(--star-primary)]/35",
  muted: "text-[var(--star-fg-3)]/35",
};

const FADE_MASK =
  "radial-gradient(ellipse at center, rgb(var(--star-shade-rgb)) 22%, transparent 76%)";

/**
 * 点阵背景
 * 用 SVG `pattern` 平铺，而不是逐点生成节点，格子数量与开销无关；
 * 只做装饰，默认 `aria-hidden` + `pointer-events-none`，铺满最近的定位祖先。
 * @param props 间距、半径、位移、色调与光晕
 * @returns 点阵 svg
 */
export function DotPattern({
  width = 16,
  height = 16,
  cx = 1,
  cy = 1,
  cr = 1,
  x = 0,
  y = 0,
  glow = false,
  fade = true,
  tone = "default",
  className,
  style,
  ...props
}: DotPatternProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const dotId = `star-dots-${uid}`;
  const haloId = `star-dots-halo-${uid}`;

  const maskStyle: CSSProperties = fade
    ? { maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK }
    : {};

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      data-star-dot-pattern=""
      data-star-dot-pattern-svg=""
      data-glow={String(glow)}
      data-tone={tone}
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        TONE_CLASS[tone],
        className,
      )}
      style={{ ...maskStyle, ...style }}
      {...props}
    >
      <defs>
        <pattern
          id={dotId}
          x={x}
          y={y}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
        >
          <circle cx={cx} cy={cy} r={cr} fill="currentColor" />
        </pattern>
        <pattern
          id={haloId}
          x={x}
          y={y}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
        >
          <circle cx={cx} cy={cy} r={cr * 2.6} fill="currentColor" opacity="0.35" />
        </pattern>
      </defs>
      {glow ? (
        <rect
          data-star-dot-halo=""
          width="100%"
          height="100%"
          fill={`url(#${haloId})`}
        />
      ) : null}
      <rect width="100%" height="100%" fill={`url(#${dotId})`} />
    </svg>
  );
}

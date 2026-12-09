"use client";

import { useId, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 装饰形态 */
export type OrnamentKind =
  | "tape"
  | "pin"
  | "staple"
  | "scribble"
  | "circle"
  | "burst"
  | "halftone"
  | "speed"
  | "sparkle"
  | "glint"
  | "blob"
  | "grid"
  | "stamp"
  | "torn"
  | "dots";

/** 装饰落点 */
export type OrnamentPlacement =
  | "top-left"
  | "top"
  | "top-right"
  | "right"
  | "bottom-right"
  | "bottom"
  | "bottom-left"
  | "left"
  | "center";

/** 装饰尺寸 */
export type OrnamentSize = "sm" | "md" | "lg";

/** 装饰属性 */
export interface OrnamentProps extends HTMLAttributes<HTMLSpanElement> {
  /** 形态，默认 sparkle */
  kind?: OrnamentKind;
  /** 落点，默认 top-right */
  placement?: OrnamentPlacement;
  /** 尺寸，默认 md */
  size?: OrnamentSize;
  /** 旋转角度（deg），默认按形态取一个轻微角度 */
  rotate?: number;
  /** 自定义颜色，默认 currentColor */
  color?: string;
  /** 是否播放装饰动画，默认 false；减弱动效时自动关闭 */
  animated?: boolean;
  /** 装饰内容；不传时使用内置 SVG */
  children?: ReactNode;
}

const PLACEMENT_CLASS: Record<OrnamentPlacement, string> = {
  "top-left": "-left-2 -top-2",
  top: "-top-2 left-1/2 -translate-x-1/2",
  "top-right": "-right-2 -top-2",
  right: "-right-2 top-1/2 -translate-y-1/2",
  "bottom-right": "-bottom-2 -right-2",
  bottom: "-bottom-2 left-1/2 -translate-x-1/2",
  "bottom-left": "-bottom-2 -left-2",
  left: "-left-2 top-1/2 -translate-y-1/2",
  center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
};

const SIZE: Record<OrnamentSize, string> = {
  sm: "size-5",
  md: "size-8",
  lg: "size-12",
};

const DEFAULT_ROTATE: Partial<Record<OrnamentKind, number>> = {
  tape: -4,
  pin: 8,
  staple: -12,
  scribble: -3,
  circle: 6,
  burst: -6,
  speed: 0,
  sparkle: 0,
  glint: 0,
  blob: 0,
  grid: 0,
  stamp: -8,
  torn: 0,
  dots: 0,
  halftone: 0,
};

function Art({ kind, uid }: { kind: OrnamentKind; uid: string }) {
  const stroke = "currentColor";
  const halftoneId = `star-ornament-halftone-${uid}`;
  const dotsId = `star-ornament-dots-${uid}`;
  switch (kind) {
    case "tape":
      return (
        <svg viewBox="0 0 96 24" fill="none" aria-hidden="true" className="h-full w-full">
          <path d="M2 3h92v18H2z" fill="currentColor" fillOpacity="0.16" />
          <path d="M2 3h92M2 21h92" stroke={stroke} strokeOpacity="0.28" strokeDasharray="3 4" />
          <path d="M2 3 7 1v22l-5-2zM94 3l-5-2v22l5-2z" fill="currentColor" fillOpacity="0.2" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-full">
          <circle cx="12" cy="9" r="6" fill="currentColor" fillOpacity="0.22" />
          <circle cx="12" cy="9" r="2.4" fill="currentColor" />
          <path d="M12 15v6" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "staple":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-full">
          <path
            d="M6 4v10a6 6 0 0 0 12 0V6"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "scribble":
      return (
        <svg viewBox="0 0 96 16" fill="none" aria-hidden="true" className="h-full w-full">
          <path
            d="M2 10c8-7 14 4 22-1s12 5 20-1 13 4 22-1 12 4 28-2"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "circle":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="size-full">
          <ellipse
            cx="32"
            cy="32"
            rx="27"
            ry="24"
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="128 18"
            transform="rotate(-6 32 32)"
          />
        </svg>
      );
    case "burst":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="size-full">
          <path
            d="M32 3l6.2 13.6L52 12l-5.6 14L60 32l-13.6 6.2L52 52l-14-5.6L32 60l-6.2-13.6L12 52l5.6-14L4 32l13.6-6.2L12 12l14 5.6z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "halftone":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="size-full">
          <defs>
            <pattern id={halftoneId} width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.1" fill="currentColor" fillOpacity="0.5" />
            </pattern>
          </defs>
          <circle cx="24" cy="24" r="22" fill={`url(#${halftoneId})`} />
        </svg>
      );
    case "speed":
      return (
        <svg viewBox="0 0 64 32" fill="none" aria-hidden="true" className="h-full w-full">
          <path
            d="M2 6h34M10 14h44M4 22h28M22 30h38"
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "glint":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="size-full">
          <path
            d="M32 2c1.6 18 10 26.4 28 30-18 3.6-26.4 12-30 30-3.6-18-12-26.4-30-30 18-3.6 26.4-12 32-30z"
            fill="currentColor"
            fillOpacity="0.28"
          />
        </svg>
      );
    case "blob":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="size-full">
          <path
            d="M51 16c7 9 6 25-4 33S20 58 12 48 6 24 16 14s28-7 35 2z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke={stroke}
            strokeOpacity="0.28"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="size-full">
          <path
            d="M0 16h64M0 32h64M0 48h64M16 0v64M32 0v64M48 0v64"
            stroke={stroke}
            strokeOpacity="0.32"
            strokeWidth="1"
          />
        </svg>
      );
    case "stamp":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="size-full">
          <rect
            x="6"
            y="6"
            width="52"
            height="52"
            rx="4"
            stroke={stroke}
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <circle cx="32" cy="32" r="17" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.2" />
        </svg>
      );
    case "torn":
      return (
        <svg viewBox="0 0 96 12" fill="none" aria-hidden="true" className="h-full w-full">
          <path
            d="M0 11 6 4l7 5 7-6 8 6 7-5 8 7 7-6 8 5 7-6 7 6 8-5 8 6 4-3v3z"
            fill="currentColor"
            fillOpacity="0.14"
          />
        </svg>
      );
    case "dots":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="size-full">
          <defs>
            <pattern id={dotsId} width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.9" fill="currentColor" fillOpacity="0.55" />
            </pattern>
          </defs>
          <rect width="48" height="48" fill={`url(#${dotsId})`} />
        </svg>
      );
    case "sparkle":
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="size-full">
          <path
            d="M24 3c1 12 6 18 18 21-12 3-17 9-18 21-1-12-6-18-18-21 12-3 17-9 18-21z"
            fill="currentColor"
            fillOpacity="0.5"
          />
        </svg>
      );
  }
}

/**
 * 材质装饰
 * 只输出稳定钩子与一段内联 SVG，位置、颜色、旋转都可被样式包覆盖；
 * 不参与布局、不接收指针事件，适合贴在卡片、按钮或区块边缘。
 * @param props 形态、落点、尺寸与自定义内容
 * @returns 装饰容器
 */
export function Ornament({
  className,
  kind = "sparkle",
  placement = "top-right",
  size = "md",
  rotate,
  color,
  animated = false,
  children,
  style,
  ...props
}: OrnamentProps) {
  const degree = rotate ?? DEFAULT_ROTATE[kind] ?? 0;
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <span
      aria-hidden="true"
      data-star-ornament=""
      data-kind={kind}
      data-placement={placement}
      data-size={size}
      data-animated={String(animated)}
      className={cn(
        "pointer-events-none absolute z-[2] select-none",
        kind === "tape" || kind === "torn" ? "h-6 w-24" : SIZE[size],
        PLACEMENT_CLASS[placement],
        animated && "motion-safe:animate-[star-ornament-float_4s_ease-in-out_infinite]",
        className,
      )}
      style={
        {
          color: color ?? "currentColor",
          rotate: `${degree}deg`,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <span data-star-ornament-svg="" className="block size-full">
        {children ?? <Art kind={kind} uid={uid} />}
      </span>
    </span>
  );
}


"use client";

import { useId, type CSSProperties, type SVGProps } from "react";
import { cn } from "../../lib/cn";

/** 液态玻璃折射滤镜的固定 id；材质包可直接引用 */
export const STAR_LIQUID_FILTER_ID = "star-liquid-refraction";

/** SVG 定义层属性 */
export interface OrnamentDefsProps extends SVGProps<SVGSVGElement> {
  /** 是否输出液态玻璃折射滤镜，默认 true */
  liquid?: boolean;
}

/**
 * 渲染材质包可复用的 SVG defs。
 * 组件本身零尺寸、不接收指针事件；使用方只要把它放进页面一次即可。
 * @param props 滤镜开关与原生 svg 属性
 * @returns 绝对定位的 defs 容器
 */
export function OrnamentDefs({
  liquid = true,
  className,
  style,
  ...props
}: OrnamentDefsProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const paper = `star-paper-${uid}`;
  const glaze = `star-glaze-${uid}`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      data-star-ornament-defs=""
      className={cn("pointer-events-none absolute", className)}
      style={{ position: "absolute", width: 0, height: 0, ...style } as CSSProperties}
      {...props}
    >
      <defs>
        <pattern
          id={paper}
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-1.2)"
        >
          <path
            d="M0 4h26M0 11h26M0 19h26"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="0.6"
          />
          <circle cx="7" cy="16" r="0.55" fill="currentColor" fillOpacity="0.18" />
          <circle cx="21" cy="8" r="0.4" fill="currentColor" fillOpacity="0.12" />
        </pattern>
        <linearGradient id={glaze} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.7" />
          <stop offset="0.45" stopColor="white" stopOpacity="0.08" />
          <stop offset="1" stopColor="white" stopOpacity="0.24" />
        </linearGradient>
        {liquid ? (
          <filter
            id={STAR_LIQUID_FILTER_ID}
            x="-12%"
            y="-12%"
            width="124%"
            height="124%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008 0.014"
              numOctaves="1"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="7" result="soft" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="soft"
              scale="14"
              xChannelSelector="R"
              yChannelSelector="G"
              result="warp"
            />
            <feGaussianBlur in="warp" stdDeviation="0.35" />
          </filter>
        ) : null}
      </defs>
    </svg>
  );
}


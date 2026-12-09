import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 背景图案 */
export type BackgroundPattern = "dot" | "grid" | "ray" | "gradient";

/** 图案密度 */
export type BackgroundDensity = "sparse" | "medium" | "dense";

/** 边缘渐隐 */
export type BackgroundFade = "none" | "radial" | "linear";

/** 背景属性 */
export interface BackgroundProps extends HTMLAttributes<HTMLDivElement> {
  /** 图案，默认 dot */
  pattern?: BackgroundPattern;
  /** 密度，默认 medium */
  density?: BackgroundDensity;
  /** 渐隐，默认 none */
  fade?: BackgroundFade;
}

const DENSITY: Record<BackgroundDensity, string> = {
  sparse: "24px",
  medium: "16px",
  dense: "10px",
};

/**
 * 生成纯 CSS 背景
 * @param pattern 图案
 * @param density 密度
 * @returns 背景样式
 */
export function backgroundImage(
  pattern: BackgroundPattern,
  density: BackgroundDensity,
): CSSProperties {
  const size = DENSITY[density];
  const line = "color-mix(in oklab, var(--star-fg-3) 24%, transparent)";

  if (pattern === "grid") {
    return {
      backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
      backgroundSize: `${size} ${size}`,
    };
  }
  if (pattern === "ray") {
    return {
      backgroundImage: `repeating-linear-gradient(45deg, ${line} 0 1px, transparent 1px ${size})`,
    };
  }
  if (pattern === "gradient") {
    return {
      backgroundImage:
        "radial-gradient(circle at 18% 20%, var(--star-primary-soft), transparent 34%), radial-gradient(circle at 82% 78%, color-mix(in oklab, var(--star-warning) 16%, transparent), transparent 38%)",
    };
  }
  return {
    backgroundImage: `radial-gradient(${line} 1px, transparent 1px)`,
    backgroundSize: `${size} ${size}`,
  };
}

const FADE_STYLE: Record<BackgroundFade, CSSProperties> = {
  none: {},
  radial: {
    maskImage: "radial-gradient(ellipse at center, black 35%, transparent 82%)",
  },
  linear: {
    maskImage: "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
  },
};

/**
 * 背景
 * 纯 CSS `background-image`，不挂事件、不创建动画帧。
 * @param props 图案、密度与渐隐
 * @returns 绝对定位背景层
 */
export function Background({
  className,
  pattern = "dot",
  density = "medium",
  fade = "none",
  style,
  ...props
}: BackgroundProps) {
  return (
    <div
      aria-hidden="true"
      data-star-background=""
      data-pattern={pattern}
      data-density={density}
      data-fade={fade}
      data-star-background-layer=""
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{ ...backgroundImage(pattern, density), ...FADE_STYLE[fade], ...style }}
      {...props}
    />
  );
}

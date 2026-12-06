import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 流光文字属性 */
export interface ShimmerTextProps extends HTMLAttributes<HTMLSpanElement> {
  /** 扫过一次的秒数，默认 2.4 */
  duration?: number;
  /** 高光颜色，默认取 `--star-primary` */
  highlight?: string;
  /** 是否播放流光，默认 true；传 false 时退化为普通文字 */
  animated?: boolean;
  /** 外观：单向扫光 / 呼吸 */
  variant?: "shine" | "glow";
  /** 扫光方向 */
  direction?: "left" | "right";
}

/**
 * 流光文字
 * 渐变按文字裁切（`background-clip: text`），扫光只动 `background-position`，
 * 不改字号与行高，因此不会引起布局抖动。
 * @param props 时长、高光色与动画开关
 * @returns 文字元素
 */
export function ShimmerText({
  className,
  children,
  duration = 2.4,
  highlight = "var(--star-primary)",
  animated = true,
  variant = "shine",
  direction = "left",
  style,
  ...props
}: ShimmerTextProps) {
  return (
    <span
      data-star-shimmer-text=""
      data-star-motion=""
      data-animated={String(animated)}
      data-variant={variant}
      data-direction={direction}
      className={cn("inline-block font-semibold text-[var(--star-fg)]", className)}
      style={
        {
          "--star-shimmer-duration": `${duration}s`,
          "--star-shimmer-highlight": highlight,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {children}
    </span>
  );
}

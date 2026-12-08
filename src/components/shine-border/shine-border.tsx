import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 流光边框属性 */
export interface ShineBorderProps extends HTMLAttributes<HTMLDivElement> {
  /** 光带颜色，默认 var(--star-primary) */
  color?: string;
  /** 旋转一圈的秒数，默认 3 */
  duration?: number;
  /** 边框宽度（px），默认 1 */
  borderWidth?: number;
  /** 圆角；默认跟随 --star-radius-lg */
  radius?: string;
  /** 是否旋转光带，默认 true；传 false 时为静态渐变边框 */
  animated?: boolean;
  /** 光带形态，默认 conic */
  variant?: "conic" | "beam";
  /** 边框内内容 */
  children?: ReactNode;
}

/**
 * 流光边框
 * 三层结构：外层只负责内边距与圆角，中层是铺满的锥形渐变（`@property` 驱动角度旋转），
 * 内层不透明并抬到 z-index 1，把渐变中间遮住，只露出 `borderWidth` 宽的一圈。
 * 边框的可见性不依赖使用方的 Tailwind 扫描结果——核心规则都在库自己的 `base/effects.css` 里。
 * @param props 颜色、时长、边框宽度、圆角与动画开关
 * @returns 带流光边框的容器
 */
export function ShineBorder({
  className,
  children,
  color = "var(--star-primary)",
  duration = 3,
  borderWidth = 1,
  radius,
  animated = true,
  variant = "conic",
  style,
  ...props
}: ShineBorderProps) {
  return (
    <div
      data-star-shine-border=""
      data-star-motion=""
      data-animated={String(animated)}
      data-variant={variant}
      className={cn("relative", className)}
      style={
        {
          "--star-shine-color": color,
          "--star-shine-width": `${borderWidth}px`,
          "--star-shine-duration": `${duration}s`,
          ...(radius ? { "--star-shine-radius": radius } : null),
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <span aria-hidden="true" data-star-shine-layer="" />
      <div data-star-shine-inner="">{children}</div>
    </div>
  );
}

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 流光边框属性 */
export interface ShineBorderProps extends HTMLAttributes<HTMLDivElement> {
  /** 光带颜色，默认 var(--star-primary) */
  color?: string;
  /** 旋转一圈的秒数，默认 3 */
  duration?: number;
  /** 边框宽度（px），默认 1 */
  borderWidth?: number;
  /** 是否旋转光带，默认 true；传 false 时为静态渐变边框 */
  animated?: boolean;
  children?: ReactNode;
}

/**
 * 流光边框
 * 用可动画的角度变量驱动锥形渐变旋转，表现为沿边缘流动的光带；不支持 @property 的浏览器退化为静态渐变。
 * @param props 颜色、时长、边框宽度与原生 div 属性
 * @returns 带流光边框的容器
 */
export function ShineBorder({
  className,
  children,
  color = "var(--star-primary)",
  duration = 3,
  borderWidth = 1,
  animated = true,
  style,
  ...props
}: ShineBorderProps) {
  return (
    <div
      data-star-motion=""
      className={cn("relative rounded-[var(--star-radius-lg)]", className)}
      style={{ padding: borderWidth, ...style }}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background: `conic-gradient(from var(--star-shine-angle), transparent 0 78%, ${color} 100%)`,
          animation: animated ? `star-shine-rotate ${duration}s linear infinite` : undefined,
        }}
      />
      <div className="relative rounded-[calc(var(--star-radius-lg)-1px)] bg-[var(--star-surface)]">
        {children}
      </div>
    </div>
  );
}

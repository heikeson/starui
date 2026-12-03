import type { SVGProps } from "react";
import { cn } from "../../lib/cn";

const SIZE_CLASS = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
} as const;

/** 转圈属性 */
export interface SpinnerProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** 尺寸 */
  size?: keyof typeof SIZE_CLASS;
  /** 无障碍文案；传空字符串则视为纯装饰 */
  label?: string;
}

/**
 * 加载转圈
 * @param props 尺寸与无障碍文案
 * @returns SVG 元素
 */
export function Spinner({ size = "md", label = "加载中", className, ...props }: SpinnerProps) {
  return (
    <svg
      className={cn("animate-spin shrink-0", SIZE_CLASS[size], className)}
      viewBox="0 0 24 24"
      fill="none"
      role={label ? "status" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      data-star-motion=""
      {...props}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

import type { ReactNode, SVGProps } from "react";
import { cn } from "../../lib/cn";
import { customBoxStyle } from "../../lib/control-size";

const SIZE_CLASS = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
} as const;

/** 转圈属性 */
export interface SpinnerProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** 尺寸；传数字按 px 宽高自定义 */
  size?: keyof typeof SIZE_CLASS | number;
  /** 语气 */
  tone?: "current" | "primary" | "muted";
  /** 无障碍文案 / 可选可见标签；传空字符串则视为纯装饰 */
  label?: ReactNode;
  /** 在图标右侧显示 label */
  showLabel?: boolean;
  /**
   * 是否播放旋转，默认 true。
   * 传 false 时停在起始角度，适用于已经在别处表达「正在加载」的场合。
   */
  animated?: boolean;
}

/**
 * 加载转圈
 * @param props 尺寸、语气、无障碍文案与旋转开关
 * @returns SVG 元素
 */
export function Spinner({
  size = "md",
  tone = "current",
  label = "加载中",
  showLabel = false,
  animated = true,
  className,
  style,
  ...props
}: SpinnerProps) {
  const ariaLabel = typeof label === "string" ? label : "加载中";
  const presetSize = typeof size === "number" ? "md" : size;
  const sizeStyle = customBoxStyle(size);
  const icon = (
    <svg
      className={cn(
        "shrink-0",
        SIZE_CLASS[presetSize],
        tone === "primary" && "text-[var(--star-primary)]",
        tone === "muted" && "text-[var(--star-fg-3)]",
        !showLabel && className,
      )}
      viewBox="0 0 24 24"
      fill="none"
      role={ariaLabel ? "status" : undefined}
      aria-label={ariaLabel || undefined}
      aria-hidden={ariaLabel ? undefined : true}
      data-star-spinner=""
      data-star-spinner-icon=""
      data-star-motion=""
      data-animated={String(animated)}
      {...props}
      style={{ ...sizeStyle, ...style }}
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
  if (!showLabel || !label) return icon;
  return (
    <span
      data-star-spinner=""
      className={cn("inline-flex items-center gap-2 text-sm text-[var(--star-fg-2)]", className)}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}

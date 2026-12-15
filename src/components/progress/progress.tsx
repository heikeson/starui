import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { isCustomSize } from "../../lib/control-size";

/** 进度条尺寸：预设档位或任意 px（line 为条高，circle 为直径） */
export type ProgressSize = "sm" | "md" | "lg" | number;

/** 进度条语气 */
export type ProgressTone = "primary" | "success" | "warning" | "danger" | "neutral";

/** 进度条形态 */
export type ProgressVariant = "line" | "circle";

/** 进度条属性 */
export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** 当前值（0 ~ max），超出范围自动截断 */
  value: number;
  /** 最大值 */
  max?: number;
  /** 无障碍标签 */
  label?: string;
  /** 尺寸：预设档位或任意 px，line 为条高、circle 为直径，默认 md */
  size?: ProgressSize;
  /** 语气 */
  tone?: ProgressTone;
  /** 形态，默认 line */
  variant?: ProgressVariant;
  /** 流光波纹 */
  wave?: boolean;
  /** 显示数值 */
  showInfo?: boolean;
  /** 数值格式化 */
  infoFormat?: (value: number, max: number) => string;
  /** 过渡时长（毫秒） */
  duration?: number;
}

const TONE_CLASS: Record<ProgressTone, string> = {
  primary: "text-[var(--star-primary)]",
  success: "text-[var(--star-success)]",
  warning: "text-[var(--star-warning)]",
  danger: "text-[var(--star-danger)]",
  neutral: "text-[var(--star-fg-2)]",
};

type ProgressPreset = Exclude<ProgressSize, number>;

const LINE_SIZE: Record<ProgressPreset, string> = {
  sm: "h-1",
  md: "h-2",
  lg: "h-3",
};

const CIRCLE_SIZE: Record<ProgressPreset, number> = {
  sm: 40,
  md: 56,
  lg: 72,
};

/**
 * 进度条
 * line / circle 两种形态，五档语气、三档尺寸；wave 只叠一层流光，不改值。
 * @param props 当前值、最大值、形态与状态
 * @returns 进度条元素
 */
export function Progress({
  className,
  value,
  max = 100,
  label = "进度",
  size = "md",
  tone = "primary",
  variant = "line",
  wave = false,
  showInfo = false,
  infoFormat,
  duration = 320,
  style,
  ...props
}: ProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100));
  /**
   * aria-valuenow 必须落在 [valuemin, valuemax] 之间，否则读屏软件会念出「120 / 100」。
   * 视觉那边一直有裁切（percent），这里之前漏了。
   */
  const ariaValue = Math.min(safeMax, Math.max(0, value));
  const info = infoFormat ? infoFormat(value, safeMax) : `${Math.round(percent)}%`;
  const styleWithDuration = {
    "--star-progress-duration": `${duration}ms`,
    ...style,
  } as CSSProperties;
  const customPx = isCustomSize(size) ? size : undefined;
  const linearSize = customPx ? { height: `${customPx}px` } : undefined;

  if (variant === "circle") {
    const px = customPx ?? CIRCLE_SIZE[size as ProgressPreset];
    const radius = 16;
    const circumference = 2 * Math.PI * radius;
    return (
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={ariaValue}
        data-star-progress=""
        data-variant="circle"
        data-tone={tone}
        data-size={size}
        className={cn("inline-flex flex-col items-center gap-1", TONE_CLASS[tone], className)}
        style={styleWithDuration}
        {...props}
      >
        <svg viewBox="0 0 40 40" width={px} height={px} className="-rotate-90">
          <circle cx="20" cy="20" r={radius} fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="3.5" />
          <circle
            cx="20"
            cy="20"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - percent / 100)}
            className="transition-[stroke-dashoffset] duration-[var(--star-progress-duration)] ease-[var(--star-ease-out)]"
          />
        </svg>
        {showInfo ? <span className="text-xs tabular-nums text-[var(--star-fg-2)]">{info}</span> : null}
      </div>
    );
  }

  return (
    <div
      className={cn("flex w-full items-center gap-2", className)}
      style={styleWithDuration}
      {...props}
    >
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={ariaValue}
        data-star-progress=""
        data-variant="line"
        data-tone={tone}
        data-size={size}
        data-wave={String(wave)}
        className={cn(
          "relative w-full shrink-0 overflow-hidden rounded-[var(--star-radius-full)] bg-[var(--star-surface-2)]",
          !customPx && LINE_SIZE[size as ProgressPreset],
        )}
        style={linearSize}
      >
        <div
          className={cn(
            "relative h-full w-full rounded-[inherit] bg-current",
            /*
             * 用 clip-path 而不是 width：width 每帧都会触发布局，
             * clip-path 只影响绘制，且不会像 scaleX 那样把 wave 的斜纹一起拉伸。
             */
            "transition-[clip-path] duration-[var(--star-progress-duration)] ease-[var(--star-ease-out)]",
            TONE_CLASS[tone],
            wave &&
              "after:absolute after:inset-0 after:animate-[star-shimmer_1.4s_linear_infinite] after:bg-[linear-gradient(90deg,transparent,rgb(var(--star-sheen-rgb)/0.45),transparent)] after:bg-[length:200%_100%]",
          )}
          style={{ clipPath: `inset(0 ${Math.max(0, 100 - percent)}% 0 0)` }}
          data-star-motion=""
        />
      </div>
      {showInfo ? <span className="shrink-0 text-xs tabular-nums text-[var(--star-fg-2)]">{info}</span> : null}
    </div>
  );
}

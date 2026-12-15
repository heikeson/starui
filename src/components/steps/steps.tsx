"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { isCustomSize } from "../../lib/control-size";

/** 单个步骤 */
export interface StepItem {
  /** 步骤标题 */
  title: ReactNode;
  /** 补充说明 */
  description?: ReactNode;
  /** 自定义图标；完成态与错误态仍优先用内置对勾 / 叉 */
  icon?: ReactNode;
  /** 禁止点击 */
  disabled?: boolean;
}

/** 步骤条方向 */
export type StepsDirection = "horizontal" | "vertical";

/** 当前步的状态 */
export type StepsStatus = "process" | "error";

/** 步骤条属性 */
export interface StepsProps extends Omit<HTMLAttributes<HTMLOListElement>, "onChange"> {
  /** 步骤列表 */
  items: StepItem[];
  /** 当前步索引，从 0 开始 */
  current?: number;
  /** 当前步语气：进行中 / 出错，默认 process */
  status?: StepsStatus;
  /** 方向，默认 horizontal */
  direction?: StepsDirection;
  /** 尺寸：预设档位或任意 px 圆点边长，默认 md */
  size?: "sm" | "md" | number;
  /** 允许点击已到达的步骤 */
  clickable?: boolean;
  /** 点击步骤回调 */
  onChange?: (index: number) => void;
  /** 无障碍名称，默认「步骤」 */
  label?: string;
}

type StepState = "wait" | "process" | "finish" | "error";

type StepsPreset = "sm" | "md";

const MARKER_SIZE: Record<StepsPreset, string> = {
  sm: "size-6 text-star-xs",
  md: "size-7 text-xs",
} as const;
const TITLE_SIZE: Record<StepsPreset, string> = { sm: "text-xs", md: "text-sm" } as const;
const DESC_SIZE: Record<StepsPreset, string> = { sm: "text-star-xs", md: "text-xs" } as const;

function stateOf(index: number, current: number, status: StepsStatus): StepState {
  if (index < current) return "finish";
  if (index === current) return status === "error" ? "error" : "process";
  return "wait";
}

/**
 * 步骤圆点
 * 完成态画对勾、错误态画叉，其余显示序号或自定义图标。
 */
function Marker({
  index,
  state,
  size,
  icon,
}: {
  index: number;
  state: StepState;
  size: StepsPreset | number;
  icon?: ReactNode;
}) {
  const customPx = isCustomSize(size) ? size : undefined;
  const preset = typeof size === "number" ? undefined : size;
  return (
    <span
      aria-hidden="true"
      data-state={state}
      className={cn(
        "relative z-10 grid shrink-0 place-items-center rounded-[var(--star-radius-full)] border font-semibold tabular-nums",
        "transition-[background-color,border-color,color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        preset && MARKER_SIZE[preset],
        state === "finish" &&
          "border-transparent bg-[var(--star-primary)] text-[var(--star-primary-fg)]",
        state === "process" &&
          "border-[var(--star-primary)] bg-[var(--star-primary)] text-[var(--star-primary-fg)] ring-4 ring-[var(--star-primary)]/12",
        state === "error" &&
          "border-[var(--star-danger)] bg-[var(--star-danger)] text-[var(--star-danger-fg)] ring-4 ring-[var(--star-danger)]/12",
        state === "wait" &&
          "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg-3)]",
      )}
      style={
        customPx
          ? { width: customPx, height: customPx, fontSize: Math.max(10, Math.round(customPx * 0.45)) }
          : undefined
      }
    >
      {state === "finish" ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="size-3.5">
          <path d="m5.5 12.5 4 4 9-9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : state === "error" ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="size-3.5">
          <path d="m7 7 10 10M17 7 7 17" strokeLinecap="round" />
        </svg>
      ) : (
        (icon ?? index + 1)
      )}
    </span>
  );
}

/**
 * 步骤条
 * 横向按段均分、纵向沿左侧串成一条线；当前步用 `aria-current="step"`，
 * 出错时只换颜色与叉号，不改变编号逻辑。`clickable` 只放行已到达的步骤。
 * @param props 步骤、当前索引、方向与点击回调
 * @returns 步骤条列表
 */
export function Steps({
  items,
  current = 0,
  status = "process",
  direction = "horizontal",
  size = "md",
  clickable = false,
  onChange,
  label = "步骤",
  className,
  ...props
}: StepsProps) {
  const last = items.length - 1;
  const preset = typeof size === "number" ? undefined : size;
  const textSizeClass = preset
    ? TITLE_SIZE[preset]
    : isCustomSize(size) && size >= 32
      ? "text-sm"
      : "text-xs";
  const descSizeClass = preset
    ? DESC_SIZE[preset]
    : isCustomSize(size) && size >= 32
      ? "text-xs"
      : "text-star-xs";

  return (
    <ol
      aria-label={label}
      data-star-steps=""
      data-star-motion=""
      data-direction={direction}
      data-size={String(size)}
      className={cn(
        "flex list-none",
        direction === "horizontal" ? "w-full" : "flex-col",
        className,
      )}
      {...props}
    >
      {items.map((item, index) => {
        const state = stateOf(index, current, status);
        const reachable = clickable && index <= current && !item.disabled;
        const marker = <Marker index={index} state={state} size={size} icon={item.icon} />;
        const text = (
          <>
            <span
              className={cn(
                "block truncate font-medium",
                textSizeClass,
                state === "wait" ? "text-[var(--star-fg-3)]" : "text-[var(--star-fg)]",
              )}
            >
              {item.title}
            </span>
            {item.description ? (
              <span className={cn("mt-0.5 block text-[var(--star-fg-3)]", descSizeClass)}>
                {item.description}
              </span>
            ) : null}
          </>
        );
        const heading = (
          <span className="min-w-0">{text}</span>
        );
        const interactive = reachable ? (
          <button
            type="button"
            onClick={() => onChange?.(index)}
            className="flex min-w-0 items-center gap-2.5 rounded-[var(--star-radius-sm)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            {marker}
            {heading}
          </button>
        ) : (
          <div className="flex min-w-0 items-center gap-2.5">
            {marker}
            {heading}
          </div>
        );

        return (
          <li
            key={index}
            aria-current={index === current ? "step" : undefined}
            data-state={state}
            data-star-steps-item=""
            className={cn("min-w-0", direction === "horizontal" ? "flex-1" : "flex gap-3")}
          >
            {direction === "horizontal" ? (
              <div data-star-steps-row="" className="flex items-center gap-2.5">
                {interactive}
                {index < last ? (
                  <span
                    aria-hidden="true"
                    data-star-steps-connector=""
                    className={cn(
                      "h-px min-w-3 flex-1 transition-colors duration-[var(--star-duration)]",
                      index < current
                        ? "bg-[var(--star-primary)]/55"
                        : "bg-[var(--star-border-strong)]",
                    )}
                  />
                ) : null}
              </div>
            ) : (
              <>
                <div className="flex flex-col items-center">
                  {marker}
                  {index < last ? (
                    <span
                      aria-hidden="true"
                      data-star-steps-connector=""
                      className={cn(
                        "my-1 w-px flex-1",
                        index < current
                          ? "bg-[var(--star-primary)]/55"
                          : "bg-[var(--star-border-strong)]",
                      )}
                    />
                  ) : null}
                </div>
                <div className={cn("min-w-0", index < last ? "pb-6" : "pb-0")}>
                  {reachable ? (
                    <button
                      type="button"
                      onClick={() => onChange?.(index)}
                      className="block min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                    >
                      {text}
                    </button>
                  ) : (
                    <div className="min-w-0">{text}</div>
                  )}
                </div>
              </>
            )}
          </li>
        );
      })}
    </ol>
  );
}

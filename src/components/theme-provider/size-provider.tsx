"use client";

import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 可配置的控件尺寸档位 */
export const CONTROL_SIZE_KEYS = ["sm", "md", "lg", "xl"] as const;

/** 控件尺寸档位名 */
export type ControlSizeKey = (typeof CONTROL_SIZE_KEYS)[number];

/** 尺寸值：数字按 px，字符串原样写入 */
export type ControlSizeValue = number | string;

/** 尺寸作用域属性 */
export interface SizeProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** 小号控件高度 */
  sm?: ControlSizeValue;
  /** 中号控件高度 */
  md?: ControlSizeValue;
  /** 大号控件高度 */
  lg?: ControlSizeValue;
  /** 特大号控件高度 */
  xl?: ControlSizeValue;
  /** 被作用域包裹的内容 */
  children?: ReactNode;
}

function toLength(value: ControlSizeValue) {
  return typeof value === "number" ? `${value}px` : value;
}

/**
 * 控件尺寸作用域
 * 把四档高度写成 `--star-control-h-*` 变量，子树内的 Button / Input / Select
 * 等控件会按变量取高。数字按 px，例如 `<SizeProvider md={36}>`。
 * 只写变量、不包额外布局层，默认 `display: contents`。
 * @param props 四档高度与原生 div 属性
 * @returns 尺寸作用域容器
 */
export function SizeProvider({
  sm,
  md,
  lg,
  xl,
  className,
  style,
  children,
  ...props
}: SizeProviderProps) {
  const vars: Record<string, string> = {};
  if (sm !== undefined) vars["--star-control-h-sm"] = toLength(sm);
  if (md !== undefined) vars["--star-control-h-md"] = toLength(md);
  if (lg !== undefined) vars["--star-control-h-lg"] = toLength(lg);
  if (xl !== undefined) vars["--star-control-h-xl"] = toLength(xl);

  return (
    <div
      data-star-size-scope=""
      className={cn("contents", className)}
      style={{ ...(vars as CSSProperties), ...style }}
      {...props}
    >
      {children}
    </div>
  );
}

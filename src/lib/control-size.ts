import type { CSSProperties } from "react";

/** 控件尺寸预设 */
export type ControlSizePreset = "sm" | "md" | "lg";

/** 控件尺寸：预设档位，或直接给 px 高度 */
export type ControlSize = ControlSizePreset | number;

/**
 * 是否自定义 px 尺寸
 * @param size 尺寸值
 * @returns 有限正数时为 true
 */
export function isCustomSize(size: unknown): size is number {
  return typeof size === "number" && Number.isFinite(size) && size > 0;
}

/**
 * 把自定义 px 尺寸转成行内样式；预设档位返回 undefined，交回类名。
 * @param size 尺寸值
 * @param property 写 height 还是 minHeight，默认 height
 * @returns 行内尺寸样式
 */
export function customSizeStyle(
  size: unknown,
  property: "height" | "minHeight" = "height",
): CSSProperties | undefined {
  if (!isCustomSize(size)) return undefined;
  return { [property]: `${Math.round(size * 100) / 100}px` };
}

/**
 * 正方形自定义尺寸（图标类组件）
 * @param size 尺寸值
 * @returns 宽高等值的行内样式
 */
export function customBoxStyle(size: unknown): CSSProperties | undefined {
  if (!isCustomSize(size)) return undefined;
  const px = `${Math.round(size * 100) / 100}px`;
  return { width: px, height: px };
}

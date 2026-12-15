import type { CSSProperties } from "react";

/** 控件尺寸预设 */
export type ControlSizePreset = "sm" | "md" | "lg";

/** 控件尺寸：预设档位，或直接给 px 高度 */
export type ControlSize = ControlSizePreset | number;

/** 控件宽高：数字 px、任意 CSS 长度或 auto */
export type ControlExtent = number | (string & {});

/**
 * 是否为 auto 宽高
 * @param value 宽高值
 * @returns 字符串形态的 auto 时为 true
 */
export function isAutoExtent(value: unknown): boolean {
  return typeof value === "string" && value.trim().toLowerCase() === "auto";
}

/**
 * 生成控件宽高样式。
 * 宽高不能同时 auto：宽度未显式给出或本身为 auto 时，高度 auto 会被忽略，
 * 交回 size 档位，避免二维尺寸完全由内容决定。
 * @param width 宽度：数字 px 或 CSS 长度；未传视为 auto
 * @param height 高度：数字 px、CSS 长度或 auto；仅在宽度显式时允许 auto
 * @returns 行内样式与高度 auto 标记
 */
export function controlExtentStyle(
  width: unknown,
  height: unknown,
): { style?: CSSProperties; heightAuto: boolean } {
  const widthAuto = width === undefined || isAutoExtent(width);
  const heightAuto = !widthAuto && isAutoExtent(height);
  const style: CSSProperties = {};

  if (!widthAuto) {
    if (typeof width === "number" && Number.isFinite(width) && width > 0) {
      style.width = `${Math.round(width * 100) / 100}px`;
    } else if (typeof width === "string" && width.trim()) {
      style.width = width.trim();
    }
  }

  if (heightAuto) {
    style.height = "auto";
  } else if (typeof height === "number" && Number.isFinite(height) && height > 0) {
    style.height = `${Math.round(height * 100) / 100}px`;
  } else if (typeof height === "string" && height.trim() && !isAutoExtent(height)) {
    style.height = height.trim();
  }

  return { style: Object.keys(style).length ? style : undefined, heightAuto };
}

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

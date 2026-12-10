import type { CSSProperties } from "react";
import { toVarName } from "../../lib/css-var";
import { isSafeCssKey, isSafeCssValue } from "../../lib/css-text";
import type { StarColorTokens } from "./theme-provider";

/** 可覆盖的圆角令牌 */
export const STAR_RADIUS_KEYS = ["xs", "sm", "md", "lg", "full"] as const;
/** 圆角令牌名 */
export type StarRadiusKey = (typeof STAR_RADIUS_KEYS)[number];
/** 圆角取值；数字按 px 处理 */
export type StarRadiusTokens = Partial<Record<StarRadiusKey, number | string>>;

/** 可覆盖的字体令牌 */
export const STAR_FONT_KEYS = ["sans", "mono"] as const;
/** 字体令牌名 */
export type StarFontKey = (typeof STAR_FONT_KEYS)[number];
/** 字体令牌 */
export type StarFontTokens = Partial<Record<StarFontKey, string>>;

/** 可覆盖的阴影令牌 */
export const STAR_SHADOW_KEYS = ["raise", "card", "pop", "float"] as const;
/** 阴影令牌名 */
export type StarShadowKey = (typeof STAR_SHADOW_KEYS)[number];
/** 阴影令牌 */
export type StarShadowTokens = Partial<Record<StarShadowKey, string>>;

/** 可覆盖的动效令牌 */
export const STAR_MOTION_KEYS = [
  "duration-instant",
  "duration-fast",
  "duration",
  "duration-slow",
  "spin-duration",
  "breathe-duration",
  "ease",
  "ease-out",
  "ease-in",
  "ease-standard",
] as const;
/** 动效令牌名 */
export type StarMotionKey = (typeof STAR_MOTION_KEYS)[number];
/** 动效令牌；时长类数字按 ms 处理 */
export type StarMotionTokens = Partial<Record<StarMotionKey, number | string>>;

/**
 * 按毫秒补单位的动效键。
 * 其余键（`ease*`）原样保留字符串。
 * 用白名单而不是 `startsWith("duration")`：`spin-duration` / `breathe-duration`
 * 不以 duration 开头，但它们也是时长。
 */
const MOTION_MS_KEYS: ReadonlySet<string> = new Set([
  "duration-instant",
  "duration-fast",
  "duration",
  "duration-slow",
  "spin-duration",
  "breathe-duration",
]);

/** 内置形状预设；值由样式包 tokens.css 维护 */
export const STAR_SHAPES = ["default", "sharp", "soft"] as const;
/** 形状预设名 */
export type StarShape = (typeof STAR_SHAPES)[number];

/** 内置表面风格；每个名字对应一个可注册 / 注销的样式包 */
export const STAR_SURFACES = [
  "default",
  "plain",
  "sketch",
  "tech",
  "pixel",
  "brutal",
  "neumorphic",
  "organic",
  "vintage",
  "geometric",
  "comic",
  "cel",
  "clay",
  "notion",
  "liquid-glass",
  "macos",
] as const;
/** 表面风格名；可传自定义值，配合样式包或业务 CSS 扩展 */
export type StarSurface = (typeof STAR_SURFACES)[number] | (string & {});

/**
 * 设计令牌覆盖
 * 颜色沿用 `tokens` / `darkTokens`，这里补圆角、字体、阴影、动效与任意 `--star-*` 变量。
 * 样式值最终仍落到样式包的 CSS 变量上，组件本身不感知主题实现。
 */
export interface StarDesignTokens {
  /** 颜色令牌，等价于 ThemeProvider 的 tokens */
  colors?: StarColorTokens;
  /** 圆角令牌；数字按 px */
  radius?: StarRadiusTokens;
  /** 字体栈 */
  fonts?: StarFontTokens;
  /** 阴影 */
  shadows?: StarShadowTokens;
  /** 动效时长与曲线 */
  motion?: StarMotionTokens;
  /**
   * 任意令牌逃生口：键可写 `radius-md`、`--star-radius-md` 或 `star-radius-md`，
   * 统一规范化为 `--star-*`。
   */
  vars?: Record<string, string | number>;
}

function toCssValue(value: string | number, unit: "px" | "ms" | ""): string {
  if (typeof value !== "number") return value;
  if (value === 0) return "0";
  return `${value}${unit}`;
}

/**
 * 把设计令牌展开成 CSS 变量声明列表
 * 只写入「名字合法 + 值里没有 `;` `}` `<>`」的条目：这些字符能跳出当前声明或规则，
 * 而 `design.vars` 是宿主可写的逃生口，不安全的一条直接跳过。
 * @param design 设计令牌
 * @returns 变量名与值的有序列表
 */
export function designTokenEntries(
  design?: StarDesignTokens,
): Array<[string, string]> {
  if (!design) return [];
  const entries: Array<[string, string]> = [];

  function push(name: string, value: string): void {
    if (!isSafeCssKey(name.replace(/^--/, "")) || !isSafeCssValue(value)) return;
    entries.push([name, value]);
  }

  for (const [key, value] of Object.entries(design.colors ?? {})) {
    if (typeof value !== "string" || !value) continue;
    push(`--star-${key}`, value);
  }
  for (const [key, value] of Object.entries(design.radius ?? {})) {
    if (value === undefined || value === "") continue;
    push(`--star-radius-${key}`, toCssValue(value, "px"));
  }
  for (const [key, value] of Object.entries(design.fonts ?? {})) {
    if (typeof value !== "string" || !value) continue;
    push(`--star-font-${key}`, value);
  }
  for (const [key, value] of Object.entries(design.shadows ?? {})) {
    if (typeof value !== "string" || !value) continue;
    push(`--star-shadow-${key}`, value);
  }
  for (const [key, value] of Object.entries(design.motion ?? {})) {
    if (value === undefined || value === "") continue;
    const unit: "ms" | "" = MOTION_MS_KEYS.has(key) ? "ms" : "";
    push(`--star-${key}`, toCssValue(value, unit));
  }
  for (const [key, value] of Object.entries(design.vars ?? {})) {
    if (value === undefined || value === "") continue;
    push(toVarName(key), String(value));
  }

  return entries;
}

/**
 * 把设计令牌转成 CSS 声明字符串，供 ThemeProvider 的作用域样式使用
 * @param design 设计令牌
 * @returns 形如 `--star-radius-md:12px;` 的字符串
 */
export function designTokenCss(design?: StarDesignTokens): string {
  return designTokenEntries(design)
    .map(([name, value]) => `${name}:${value};`)
    .join("");
}

/**
 * 把设计令牌转成内联 style；适合只包裹一小块区域或直接写到任意元素上
 * @param design 设计令牌
 * @returns React CSSProperties（含 `--star-*` 自定义属性）
 */
export function designTokenStyle(
  design?: StarDesignTokens,
): CSSProperties & Record<string, string> {
  return Object.fromEntries(designTokenEntries(design)) as CSSProperties &
    Record<string, string>;
}

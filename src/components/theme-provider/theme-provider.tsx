"use client";

import { useId, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import {
  escapeStyleContent,
  isSafeCssKey,
  isSafeCssValue,
} from "../../lib/css-text";
import {
  designTokenCss,
  type StarDesignTokens,
  type StarShape,
  type StarSurface,
} from "./style-tokens";
import { StylePackProvider, useOptionalStylePacks } from "./style-pack-provider";
import type { StarStylePack } from "./style-pack";
import { IconSurfaceProvider } from "../icon/icon-pack";

/** 可覆盖的颜色令牌名（对应 tokens.css 里的 --star-*） */
export const STAR_COLOR_TOKENS = [
  "bg",
  "surface",
  "surface-2",
  "surface-3",
  "border",
  "border-strong",
  "fg",
  "fg-2",
  "fg-3",
  "primary",
  "primary-hover",
  "primary-fg",
  "primary-soft",
  "ring",
  "danger",
  "danger-hover",
  "danger-fg",
  "danger-ring",
  "danger-soft",
  "success",
  "success-hover",
  "success-fg",
  "success-ring",
  "success-soft",
  "warning",
  "warning-hover",
  "warning-fg",
  "warning-ring",
  "warning-soft",
  "info",
  "info-hover",
  "info-fg",
  "info-soft",
  "info-ring",
  "overlay",
  "selection",
  "scrollbar-thumb",
  "scrollbar-thumb-hover",
  "scrollbar-track",
] as const;

/** 颜色令牌名 */
export type StarColorToken = (typeof STAR_COLOR_TOKENS)[number];

/** 令牌覆盖表 */
export type StarColorTokens = Partial<Record<StarColorToken, string>>;

/** 内置配色预设 */
export const STAR_PALETTES = [
  "teal",
  "indigo",
  "amber",
  "rose",
  "forest",
  "ocean",
  "graphite",
] as const;

/** 内置配色名 */
export type StarPaletteName = (typeof STAR_PALETTES)[number];

/** 并联主题作用域 */
export interface ThemeScope {
  /** 作用域名，默认 scope-{index} */
  name?: string;
  /** 亮色令牌 */
  tokens?: StarColorTokens;
  /** 暗色令牌 */
  darkTokens?: StarColorTokens;
  /** 配色预设 */
  palette?: StarPaletteName;
  /** 设计令牌：圆角、字体、阴影、动效与自定义变量 */
  design?: StarDesignTokens;
  /** 暗色下额外的设计令牌覆盖 */
  darkDesign?: StarDesignTokens;
  /** 圆角风格预设，默认 default；design.radius 会覆盖预设 */
  shape?: StarShape;
  /** 表面风格 id：由已注册的样式包负责令牌与具体绘制 */
  surface?: StarSurface;
  /** 强制明暗 */
  colorScheme?: "light" | "dark";
}

/** 主题提供者属性 */
export interface ThemeProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** 亮色下的令牌覆盖 */
  tokens?: StarColorTokens;
  /** 暗色下的令牌覆盖，在 `.dark` 作用域内生效 */
  darkTokens?: StarColorTokens;
  /** 配色预设；自定义 tokens 会覆盖同名变量 */
  palette?: StarPaletteName;
  /** 设计令牌：圆角、字体、阴影、动效与自定义变量 */
  design?: StarDesignTokens;
  /** 暗色下额外的设计令牌覆盖 */
  darkDesign?: StarDesignTokens;
  /** 圆角风格预设，默认 default；design.radius 会覆盖预设 */
  shape?: StarShape;
  /** 表面风格 id：由已注册的样式包负责令牌与具体绘制 */
  surface?: StarSurface;
  /** 独立使用 ThemeProvider 时注册的样式包；仅传入的包会加载并生效 */
  stylePacks?: StarStylePack[];
  /** 强制明暗；不传则跟随宿主的 `.dark` */
  colorScheme?: "light" | "dark";
  /** 并联主题列表 */
  scopes?: ThemeScope[];
  /** 当前激活作用域名；默认第一个 */
  activeScope?: string;
  /** 被主题作用域包裹的内容 */
  children?: ReactNode;
}

/**
 * 把令牌表转成 CSS 变量声明
 * 只接受「键名合法 + 值里没有 `;` `}` `<>`」的组合：这两个字符能跳出当前声明或规则，
 * 值一旦由宿主输入拼进来就能注入任意声明；不安全的那条直接跳过，不静默拼进样式表。
 * @param tokens 令牌覆盖
 * @returns 形如 `--star-primary:#123;` 的字符串
 */
function toCssVars(tokens?: StarColorTokens): string {
  if (!tokens) return "";
  return Object.entries(tokens)
    .filter(
      ([key, value]) =>
        typeof value === "string" &&
        value.length > 0 &&
        isSafeCssKey(key) &&
        isSafeCssValue(value),
    )
    .map(([key, value]) => `--star-${key}:${value};`)
    .join("");
}

/**
 * 主题提供者
 * 在子树根节点上按作用域覆盖 `--star-*` 令牌：亮色一份、暗色一份（挂在 `.dark` 上）。
 * `design` 额外覆盖圆角、字体、阴影与动效；`shape` 直接套用样式包的圆角预设。
 * 只写变量，不动组件类名，所以作用域内的所有 starui 组件都会跟着换色。
 * @param props 亮/暗令牌覆盖、强制明暗与原生 div 属性
 * @returns 包装元素（必要时附带一段作用域样式）
 */
export function ThemeProvider({
  tokens,
  darkTokens,
  palette,
  design,
  darkDesign,
  shape = "default",
  surface = "default",
  stylePacks,
  colorScheme,
  scopes,
  activeScope,
  className,
  children,
  ...props
}: ThemeProviderProps) {
  const rawId = useId();
  const stylePackContext = useOptionalStylePacks();
  const scope = `star-theme-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const themes: ThemeScope[] = scopes?.length
    ? scopes
    : [{ tokens, darkTokens, palette, design, darkDesign, shape, surface, colorScheme }];
  const selected = activeScope
    ? themes.find((item, index) => (item.name ?? `scope-${index}`) === activeScope) ?? themes[0]
    : themes[0];
  const selectedName = selected?.name ?? "scope-0";
  const css = themes
    .map((item, index) => {
      const name = item.name ?? `scope-${index}`;
      const selector = scopes?.length
        ? `[data-star-theme="${scope}"][data-star-scope="${name}"]`
        : `[data-star-theme="${scope}"]`;
      const light = [toCssVars(item.tokens), designTokenCss(item.design)]
        .filter(Boolean)
        .join("");
      const dark = [toCssVars(item.darkTokens), designTokenCss(item.darkDesign)]
        .filter(Boolean)
        .join("");
      return [
        light ? `${selector}{${light}}` : "",
        dark ? `${selector}.dark,${selector}[data-theme="dark"]{${dark}}` : "",
      ].filter(Boolean).join("\n");
    })
    .filter(Boolean)
    .join("\n");
  const activeShape = selected?.shape ?? shape;
  const activeSurface = selected?.surface ?? surface;
  const availableStylePacks = stylePackContext?.packs ?? stylePacks ?? [];
  const activeStylePack = availableStylePacks.find((item) => item.id === activeSurface);

  const content = (
    <div
      data-star-theme={scope}
      data-star-theme-provider=""
      data-star-surface-boundary=""
      data-star-scope={scopes?.length ? selectedName : undefined}
      data-star-palette={selected?.palette ?? palette}
      data-star-shape={activeShape === "default" ? undefined : activeShape}
      data-star-surface={
        activeSurface === "default" || !activeSurface ? undefined : activeSurface
      }
      className={cn((selected?.colorScheme ?? colorScheme) === "dark" && "dark", className)}
      {...props}
    >
      <IconSurfaceProvider
        surfaceId={activeStylePack?.id}
        style={activeStylePack?.iconStyle}
        icons={activeStylePack?.icons}
      >
        {children}
      </IconSurfaceProvider>
    </div>
  );

  return (
    <>
      {css ? <style dangerouslySetInnerHTML={{ __html: escapeStyleContent(css) }} /> : null}
      {stylePackContext ? (
        content
      ) : (
        <StylePackProvider packs={stylePacks ?? []}>
          {content}
        </StylePackProvider>
      )}
    </>
  );
}

"use client";

import { useId, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";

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
  "success-soft",
  "warning",
  "warning-soft",
  "info",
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
 * @param tokens 令牌覆盖
 * @returns 形如 `--star-primary:#123;` 的字符串
 */
function toCssVars(tokens?: StarColorTokens): string {
  if (!tokens) return "";
  return Object.entries(tokens)
    .filter(([, value]) => typeof value === "string" && value.length > 0)
    .map(([key, value]) => `--star-${key}:${value};`)
    .join("");
}

/**
 * 主题提供者
 * 在子树根节点上按作用域覆盖 `--star-*` 令牌：亮色一份、暗色一份（挂在 `.dark` 上）。
 * 只写变量，不动组件类名，所以作用域内的所有 starui 组件都会跟着换色。
 * @param props 亮/暗令牌覆盖、强制明暗与原生 div 属性
 * @returns 包装元素（必要时附带一段作用域样式）
 */
export function ThemeProvider({
  tokens,
  darkTokens,
  palette,
  colorScheme,
  scopes,
  activeScope,
  className,
  children,
  ...props
}: ThemeProviderProps) {
  const rawId = useId();
  const scope = `star-theme-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const themes: ThemeScope[] = scopes?.length
    ? scopes
    : [{ tokens, darkTokens, palette, colorScheme }];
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
      const light = toCssVars(item.tokens);
      const dark = toCssVars(item.darkTokens);
      return [
        light ? `${selector}{${light}}` : "",
        dark ? `${selector}.dark,${selector}[data-theme="dark"]{${dark}}` : "",
      ].filter(Boolean).join("\n");
    })
    .filter(Boolean)
    .join("\n");

  return (
    <>
      {css ? <style dangerouslySetInnerHTML={{ __html: css }} /> : null}
      <div
        data-star-theme={scope}
        data-star-scope={scopes?.length ? selectedName : undefined}
        data-star-palette={selected?.palette ?? palette}
        className={cn((selected?.colorScheme ?? colorScheme) === "dark" && "dark", className)}
        {...props}
      >
        {children}
      </div>
    </>
  );
}

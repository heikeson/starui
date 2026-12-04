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
] as const;

/** 颜色令牌名 */
export type StarColorToken = (typeof STAR_COLOR_TOKENS)[number];

/** 令牌覆盖表 */
export type StarColorTokens = Partial<Record<StarColorToken, string>>;

/** 主题提供者属性 */
export interface ThemeProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** 亮色下的令牌覆盖 */
  tokens?: StarColorTokens;
  /** 暗色下的令牌覆盖，在 `.dark` 作用域内生效 */
  darkTokens?: StarColorTokens;
  /** 强制明暗；不传则跟随宿主的 `.dark` */
  colorScheme?: "light" | "dark";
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
  colorScheme,
  className,
  children,
  ...props
}: ThemeProviderProps) {
  const rawId = useId();
  const scope = `star-theme-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const light = toCssVars(tokens);
  const dark = toCssVars(darkTokens);
  const css = [
    light ? `[data-star-theme="${scope}"]{${light}}` : "",
    dark
      ? `[data-star-theme="${scope}"].dark,[data-star-theme="${scope}"][data-theme="dark"]{${dark}}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <>
      {css ? <style dangerouslySetInnerHTML={{ __html: css }} /> : null}
      <div
        data-star-theme={scope}
        className={cn(colorScheme === "dark" && "dark", className)}
        {...props}
      >
        {children}
      </div>
    </>
  );
}

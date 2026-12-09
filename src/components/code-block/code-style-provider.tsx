"use client";

/**
 * @file 代码样式包提供者
 * @description 统一注入已注册代码样式包的 CSS；运行时 register / unregister 实时生效。
 * 订阅、`packs` 同步、`inject` 过滤与样式标签注入复用 `lib/pack-provider`，
 * 本文件只保留自己的上下文与默认包列表。
 */
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { BUILTIN_CODE_STYLE_PACKS } from "./code-style-packs";
import {
  CodeStylePackRegistry,
  codeStylePackCss,
  type CodeStylePack,
} from "./code-style-pack";
import { PackStyleTag, usePackCss, usePackItems } from "../../lib/pack-provider";

interface CodeStyleContextValue {
  /** 当前可用的代码样式包 */
  packs: CodeStylePack[];
  /** 注册或替换一个包 */
  register: (pack: CodeStylePack) => void;
  /** 移除一个包 */
  unregister: (id: string) => void;
  /** 判断包是否存在 */
  has: (id: string) => boolean;
}

const CodeStyleContext = createContext<CodeStyleContextValue | null>(null);

/** 代码样式包提供者属性 */
export interface CodeStyleProviderProps {
  /** 初始包列表；不传时使用全部内置代码样式包 */
  packs?: CodeStylePack[];
  /** 自定义注册表；传入后由外部统一管理生命周期 */
  registry?: CodeStylePackRegistry;
  /** 只注入这些 id 的包 CSS；注册表仍保留全部包 */
  inject?: string | string[];
  /** 子树 */
  children?: ReactNode;
}

/**
 * 代码样式包提供者
 * 统一注入已注册代码样式包的 CSS；运行时 register / unregister 实时生效。
 * @param props 包列表或自定义注册表
 * @returns 代码样式上下文与样式注入
 */
export function CodeStyleProvider({
  packs,
  registry: externalRegistry,
  inject,
  children,
}: CodeStyleProviderProps) {
  const [registry] = useState(
    () => externalRegistry ?? new CodeStylePackRegistry(packs ?? [...BUILTIN_CODE_STYLE_PACKS]),
  );
  const items = usePackItems(registry, packs, Boolean(externalRegistry));
  const css = usePackCss(items, codeStylePackCss, inject);
  const value = useMemo<CodeStyleContextValue>(
    () => ({
      packs: items,
      register: registry.register,
      unregister: registry.unregister,
      has: registry.has,
    }),
    [items, registry],
  );

  return (
    <CodeStyleContext.Provider value={value}>
      <PackStyleTag attribute="data-star-code-style-packs" css={css} />
      {children}
    </CodeStyleContext.Provider>
  );
}

/**
 * 读取代码样式包上下文
 * @returns 当前包列表与增删方法
 */
export function useCodeStylePacks(): CodeStyleContextValue {
  const context = useContext(CodeStyleContext);
  if (!context) {
    throw new Error("[starui] useCodeStylePacks 必须在 CodeStyleProvider 内使用");
  }
  return context;
}

/** 可选读取；CodeBlock 用它在没有 Provider 时走内置回退 */
export function useOptionalCodeStylePacks(): CodeStyleContextValue | null {
  return useContext(CodeStyleContext);
}

"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { BUILTIN_CODE_STYLE_PACKS } from "./code-style-packs";
import {
  CodeStylePackRegistry,
  codeStylePackCss,
  type CodeStylePack,
} from "./code-style-pack";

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
  const items = useSyncExternalStore(
    registry.subscribe,
    registry.getSnapshot,
    registry.getServerSnapshot,
  );

  useEffect(() => {
    if (externalRegistry || !packs) return;
    registry.replace(packs);
  }, [externalRegistry, packs, registry]);

  const injectKey =
    inject == null ? null : Array.isArray(inject) ? inject.join("|") : inject;
  const injectIds = useMemo(
    () => (injectKey == null ? null : new Set(injectKey.split("|").filter(Boolean))),
    [injectKey],
  );
  const css = useMemo(() => {
    const visible = injectIds
      ? items.filter((pack) => injectIds.has(pack.id))
      : items;
    return visible.map(codeStylePackCss).join("\n");
  }, [items, injectIds]);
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
      {css ? (
        <style
          data-star-code-style-packs=""
          dangerouslySetInnerHTML={{
            __html: css.replace(/<\/style/gi, "<\\/style"),
          }}
        />
      ) : null}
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

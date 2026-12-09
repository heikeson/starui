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
import { BUILTIN_STYLE_PACKS } from "./style-packs";
import {
  StylePackRegistry,
  stylePackCss,
  type StarStylePack,
} from "./style-pack";
import { OrnamentDefs } from "../ornament/ornament-defs";
import type { StarSurface } from "./style-tokens";

interface StylePackContextValue {
  /** 当前可用的样式包 */
  packs: StarStylePack[];
  /** 注册或替换一个包 */
  register: (pack: StarStylePack) => void;
  /** 移除一个包 */
  unregister: (id: string) => void;
  /** 判断包是否存在 */
  has: (id: string) => boolean;
}

const StylePackContext = createContext<StylePackContextValue | null>(null);

/** 样式包提供者属性 */
export interface StylePackProviderProps {
  /** 初始包列表；不传时使用全部内置样式包 */
  packs?: StarStylePack[];
  /** 自定义注册表；传入后由外部统一管理生命周期 */
  registry?: StylePackRegistry;
  /**
   * 只注入这些 id 的包 CSS；注册表仍保留全部包，之后切 surface 随时可用。
   * 不传注入全部已注册包；传空数组则不注入。生产环境可传当前 surface 减小体积。
   */
  inject?: StarSurface | StarSurface[];
  /** 子树 */
  children?: ReactNode;
}

/**
 * 样式包提供者
 * 统一注入所有已注册包的 CSS；`register` / `unregister` 会实时更新样式，
 * 不需要重建页面。默认挂载全部内置样式包。
 * @param props 包列表或自定义注册表
 * @returns 带样式注入的上下文提供者
 */
export function StylePackProvider({
  packs,
  registry: externalRegistry,
  inject,
  children,
}: StylePackProviderProps) {
  const parent = useOptionalStylePacks();
  const [registry] = useState(
    () => externalRegistry ?? new StylePackRegistry(packs ?? BUILTIN_STYLE_PACKS),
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
    return visible.map(stylePackCss).join("\n");
  }, [items, injectIds]);
  const value = useMemo<StylePackContextValue>(
    () => ({
      packs: items,
      register: registry.register,
      unregister: registry.unregister,
      has: registry.has,
    }),
    [items, registry],
  );

  return (
    <StylePackContext.Provider value={value}>
      {css ? (
        <style
          data-star-style-packs=""
          dangerouslySetInnerHTML={{
            __html: css.replace(/<\/style/gi, "<\\/style"),
          }}
        />
      ) : null}
      {parent ? null : <OrnamentDefs />}
      {children}
    </StylePackContext.Provider>
  );
}

/**
 * 读取样式包上下文
 * @returns 当前包列表与增删方法
 */
export function useStylePacks(): StylePackContextValue {
  const context = useContext(StylePackContext);
  if (!context) {
    throw new Error("[starui] useStylePacks 必须在 StylePackProvider 内使用");
  }
  return context;
}

/** 可选读取；ThemeProvider 用它在已有 Provider 时避免重复注入 */
export function useOptionalStylePacks(): StylePackContextValue | null {
  return useContext(StylePackContext);
}

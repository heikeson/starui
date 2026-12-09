"use client";

/**
 * @file 包 Provider 共享机制
 * @description 表面材质包与代码样式包的 Provider 只差「默认包列表、上下文、装饰层、报错文案」，
 * 订阅注册表、同步 `packs`、按 `inject` 过滤、注入 `<style>` 这四步完全一致。
 * 这里把四步收敛成钩子与组件，各 Provider 只保留自己的语义。
 * @created 2026-12-09 18:40
 * @updated 2026-12-09 18:40
 */
import {
  useEffect,
  useMemo,
  useSyncExternalStore,
  type HTMLAttributes,
  type ReactElement,
} from "react";
import type { PackLike, PackRegistryApi } from "./pack-registry";
import { escapeStyleContent } from "./css-text";

/**
 * 订阅注册表，并在 `packs` 变化时同步进注册表
 * @param registry 注册表实例；由 Provider 用 `useState` 持有，只创建一次
 * @param packs 外部传入的包列表；省略时不覆盖注册表内容
 * @param managed 是否由外部托管（传了自定义注册表）；托管时不再写入 `packs`
 * @returns 当前包列表快照
 */
export function usePackItems<T extends PackLike>(
  registry: PackRegistryApi<T>,
  packs: T[] | undefined,
  managed: boolean,
): T[] {
  const items = useSyncExternalStore(
    registry.subscribe,
    registry.getSnapshot,
    registry.getServerSnapshot,
  );

  useEffect(() => {
    if (managed || !packs) return;
    registry.replace(packs);
  }, [managed, packs, registry]);

  return items;
}

/**
 * 按 `inject` 过滤包列表并拼接 CSS
 * @param items 当前包列表快照
 * @param toCss 单个包的 CSS 展开函数
 * @param inject 只注入这些 id 的包；省略时注入全部，传空数组时不注入
 * @returns 可直接写入 style 标签的字符串
 */
export function usePackCss<T extends PackLike>(
  items: T[],
  toCss: (pack: T) => string,
  inject?: string | string[],
): string {
  const injectKey =
    inject == null ? null : Array.isArray(inject) ? inject.join("|") : inject;
  const injectIds = useMemo(
    () => (injectKey == null ? null : new Set(injectKey.split("|").filter(Boolean))),
    [injectKey],
  );
  return useMemo(() => {
    const visible = injectIds ? items.filter((pack) => injectIds.has(pack.id)) : items;
    return visible.map(toCss).join("\n");
  }, [items, injectIds, toCss]);
}

/** 包样式注入组件属性 */
export interface PackStyleTagProps {
  /** 样式表标记属性，例如 `data-star-style-packs`；宿主与测试用它定位注入结果 */
  attribute: string;
  /** 要注入的 CSS；为空时不渲染标签 */
  css: string;
}

/**
 * 包样式注入组件
 * 把拼接好的包 CSS 写进一个 `<style>`，并带上各自的 `data-star-*` 标记。
 * @param props 标记属性与 CSS
 * @returns 有 CSS 时的 style 元素，否则 null
 */
export function PackStyleTag({ attribute, css }: PackStyleTagProps): ReactElement | null {
  if (!css) return null;
  return (
    <style
      {...({ [attribute]: "" } as HTMLAttributes<HTMLStyleElement>)}
      dangerouslySetInnerHTML={{ __html: escapeStyleContent(css) }}
    />
  );
}

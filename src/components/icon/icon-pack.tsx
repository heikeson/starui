"use client";

/**
 * @file 图标包注册与主题图标上下文
 * @description 应用图标包提供可复用 SVG 字形，材质包可以按名称覆盖其中一部分。
 */
import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
  type SVGProps,
} from "react";

/** SVG 路径部件；默认沿用 Icon 的描边与 currentColor。 */
export interface StarIconPath {
  /** SVG path 的 d 数据 */
  d: string;
  /** 填充颜色，默认 none */
  fill?: "none" | "currentColor";
  /** 描边颜色，默认 currentColor */
  stroke?: "none" | "currentColor";
  /** 单部件线宽覆盖 */
  strokeWidth?: number;
  /** 当前路径的 SVG transform，用于材质字形错位、缩放或旋转 */
  transform?: string;
  /** 当前路径透明度；材质字形可用叠加路径形成高光或墨迹 */
  opacity?: number;
}

/**
 * 材质字形对已注册图标包的引用。
 * 材质包只保存包名与图标名，不导入目标图标包；目标包未注册时引用不可解析。
 */
export interface StarIconGlyphReference {
  /** 已注册图标包 id */
  pack: string;
  /** 目标图标包内的图标名 */
  name: string;
}

/** 可作为图标字形的结构化 SVG 图形或 SVG 子节点 */
export type StarIconGlyph =
  | ReactNode
  | StarIconGlyphReference
  | {
      /** 可选 SVG 坐标系，默认 0 0 24 24 */
      viewBox?: string;
      /** 图形路径 */
      paths: StarIconPath[];
    };

/** 图标包必须提供可直接绘制的字形；包引用只允许出现在材质包中 */
export type StarIconPackGlyph = Exclude<StarIconGlyph, StarIconGlyphReference>;

/** 判断字形是否为已注册图标包引用。 */
export function isStarIconGlyphReference(
  glyph: StarIconGlyph | undefined,
): glyph is StarIconGlyphReference {
  return Boolean(
    glyph &&
      typeof glyph === "object" &&
      !Array.isArray(glyph) &&
      "pack" in glyph &&
      "name" in glyph &&
      !("paths" in glyph),
  );
}

/** 一个应用自定义图标包 */
export interface StarIconPack {
  /** 包 id；仅用小写字母、数字和连字符 */
  id: string;
  /** 图标名称到 SVG 字形的映射 */
  icons: Record<string, StarIconPackGlyph>;
}

/** 内置材质可选的图标表现方式 */
export const STAR_ICON_STYLES = [
  "line",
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

/** 材质包图标表现方式 */
export type StarIconStyle = (typeof STAR_ICON_STYLES)[number];

/** 定义并校验一个图标包 */
export function defineIconPack(pack: StarIconPack): StarIconPack {
  const id = pack.id.trim();
  if (!/^[a-z][a-z0-9-]*$/.test(id) || id === "builtin") {
    throw new Error(`[starui] 图标包 id 必须匹配 /^[a-z][a-z0-9-]*$/，且不能使用保留字 builtin：${pack.id}`);
  }
  const entries = Object.entries(pack.icons);
  if (entries.length === 0) {
    throw new Error(`[starui] 图标包 ${id} 至少需要一个图标`);
  }
  for (const [name, glyph] of entries) {
    if (!/^[a-z][a-z0-9-]*$/.test(name) || glyph == null) {
      throw new Error(`[starui] 图标包 ${id} 的图标名或字形无效：${name}`);
    }
    if (isStarIconGlyphReference(glyph)) {
      throw new Error(`[starui] 图标包 ${id} 的 ${name} 必须提供具体 SVG 字形，不能引用其他图标包`);
    }
  }
  return { ...pack, id };
}

/** 图标包提供者属性 */
export interface IconPackProviderProps {
  /** 应用图标包；嵌套提供者可扩展或替换外层同 id 包 */
  packs: StarIconPack[];
  /** 子树 */
  children?: ReactNode;
}

interface IconRuntimeValue {
  packs: ReadonlyMap<string, StarIconPack>;
  surfaceId?: string;
  surfaceStyle?: StarIconStyle;
  surfaceIcons?: Record<string, StarIconGlyph>;
}

const IconRuntimeContext = createContext<IconRuntimeValue>({ packs: new Map() });

/** 注册应用自定义图标包；包名通过 `Icon` 的 `pack` 属性或 `pack:name` 名称选择。 */
export function IconPackProvider({ packs, children }: IconPackProviderProps) {
  const parent = useContext(IconRuntimeContext);
  const value = useMemo(() => {
    const next = new Map(parent.packs);
    const localIds = new Set<string>();
    for (const rawPack of packs) {
      const pack = defineIconPack(rawPack);
      if (localIds.has(pack.id)) {
        throw new Error(`[starui] IconPackProvider 中图标包 id 重复：${pack.id}`);
      }
      localIds.add(pack.id);
      next.set(pack.id, pack);
    }
    return { ...parent, packs: next };
  }, [packs, parent]);

  return <IconRuntimeContext.Provider value={value}>{children}</IconRuntimeContext.Provider>;
}

/** ThemeProvider 内部使用：为当前材质提供稀疏字形覆盖。 */
export function IconSurfaceProvider({
  surfaceId,
  style,
  icons,
  children,
}: {
  surfaceId?: string;
  style?: StarIconStyle;
  icons?: Record<string, StarIconGlyph>;
  children?: ReactNode;
}) {
  const parent = useContext(IconRuntimeContext);
  // 只依赖父级的图标包集合：外层材质切换时父级 value 会换新，
  // 但固定材质的子树不该因此重渲染。
  const parentPacks = parent.packs;
  const value = useMemo(
    () => ({ packs: parentPacks, surfaceId, surfaceStyle: style, surfaceIcons: icons }),
    [icons, parentPacks, style, surfaceId],
  );
  return <IconRuntimeContext.Provider value={value}>{children}</IconRuntimeContext.Provider>;
}

/** Icon 内部用统一的 SVG props 渲染器，避免图标包重建外层布局。 */
export type StarIconSvgProps = SVGProps<SVGSVGElement>;

/** @internal */
export function useIconRuntime(): IconRuntimeValue {
  return useContext(IconRuntimeContext);
}

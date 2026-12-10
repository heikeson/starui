import type { StarIconGlyph, StarIconPath } from "../../../icon/icon-pack";
import type { BuiltinIconGlyph } from "../../../icon/builtin-glyphs";
import { ICON_NAMES, type IconName } from "../../../icon/icon";
import { BUILTIN_ICON_GLYPHS } from "../../../icon/builtin-glyphs";

/** 单条材质路径的覆盖属性 */
export interface MaterialPathOptions {
  /** 叠加到基准路径上的 SVG transform */
  transform?: string;
  /** 路径透明度 */
  opacity?: number;
  /** 路径填充 */
  fill?: StarIconPath["fill"];
  /** 路径描边 */
  stroke?: StarIconPath["stroke"];
  /** 路径线宽 */
  strokeWidth?: number;
}

/** 复制一枚基准字形并给所有路径应用统一材质处理。 */
export function deriveGlyph(
  glyph: BuiltinIconGlyph,
  options: MaterialPathOptions = {},
): { viewBox: "0 0 24 24"; paths: StarIconPath[] } {
  return {
    viewBox: glyph.viewBox,
    paths: glyph.paths.map((path) => ({
      ...path,
      ...options,
      transform: [path.transform, options.transform].filter(Boolean).join(" ") || undefined,
    })),
  };
}

/** 在基准字形上叠加一组材质装饰路径。 */
export function augmentGlyph(
  glyph: BuiltinIconGlyph,
  extraPaths: StarIconPath[],
  options: MaterialPathOptions = {},
): { viewBox: "0 0 24 24"; paths: StarIconPath[] } {
  const base = deriveGlyph(glyph, options);
  return {
    ...base,
    paths: [...base.paths, ...extraPaths],
  };
}

/** 创建带完整 viewBox 的结构化材质字形。 */
export function materialGlyph(
  paths: StarIconPath[],
): Extract<StarIconGlyph, { paths: StarIconPath[] }> {
  return { viewBox: "0 0 24 24", paths };
}

/**
 * 从 32 枚基准字形生成一套完整的材质字形。
 * 未单独设计的图标仍会变成材质 `surface` 字形并应用统一轮廓处理。
 */
export function deriveIconFamily(
  options: MaterialPathOptions = {},
  overrides: Partial<Record<IconName, StarIconGlyph>> = {},
): Record<IconName, StarIconGlyph> {
  return Object.fromEntries(
    ICON_NAMES.map((name) => [
      name,
      overrides[name] ?? deriveGlyph(BUILTIN_ICON_GLYPHS[name], options),
    ]),
  ) as Record<IconName, StarIconGlyph>;
}

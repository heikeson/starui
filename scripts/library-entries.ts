import { readPublicComponentNames, readStylePackNames } from "./library-manifest.mjs";

export { readPublicComponentNames, readStylePackNames };

const STYLE_PACK_DIR = "src/components/theme-provider/style-packs";
const STYLE_PACK_INDEX = `${STYLE_PACK_DIR}/index.ts`;

/**
 * 生成 tsup 入口表。
 * - `index`：完整根入口，保持旧的聚合导入兼容；
 * - `components/<name>/index`：单组件 ESM 子路径；
 * - `style-packs/index` 与 `style-packs/<name>`：样式包按需入口；
 * - `style-pack`：自定义样式包运行时契约。
 * @param root 仓库根目录
 * @returns tsup entry 映射
 */
export function createLibraryEntries(root = process.cwd()): Record<string, string> {
  const entries: Record<string, string> = {
    index: "src/index.ts",
    "style-pack": "src/components/theme-provider/style-pack.ts",
    "style-packs/index": STYLE_PACK_INDEX,
  };

  for (const name of readPublicComponentNames(root)) {
    entries[`components/${name}/index`] = `src/components/${name}/index.ts`;
  }

  for (const name of readStylePackNames(root)) {
    entries[`style-packs/${name}`] = `${STYLE_PACK_DIR}/${name}.ts`;
  }

  return entries;
}

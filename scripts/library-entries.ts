import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const COMPONENT_INDEX = "src/components/index.ts";
const STYLE_PACK_DIR = "src/components/theme-provider/style-packs";
const STYLE_PACK_INDEX = `${STYLE_PACK_DIR}/index.ts`;

/**
 * 从公开 barrel 读取组件目录，避免把内部目录误暴露成包入口。
 * @param root 仓库根目录
 * @returns 按 barrel 顺序排列的组件目录名
 */
export function readPublicComponentNames(root = process.cwd()): string[] {
  const source = readFileSync(resolve(root, COMPONENT_INDEX), "utf8");
  const names = [
    ...new Set(
      [...source.matchAll(/from\s+["']\.\/([^"']+)["']/g)].map((match) => match[1]),
    ),
  ];

  for (const name of names) {
    if (name.includes("/")) {
      throw new Error(`[starui] 组件公开入口不能嵌套：${name}`);
    }
    if (!existsSync(resolve(root, "src/components", name, "index.ts"))) {
      throw new Error(`[starui] 组件入口缺失：src/components/${name}/index.ts`);
    }
  }

  return names;
}

/**
 * 读取内置样式包文件名，新增包会自动获得独立子路径。
 * @param root 仓库根目录
 * @returns 样式包 id，不含 index
 */
export function readStylePackNames(root = process.cwd()): string[] {
  return readdirSync(resolve(root, STYLE_PACK_DIR))
    .filter((file) => file.endsWith(".ts") && file !== "index.ts" && !file.includes(".test."))
    .map((file) => file.slice(0, -3))
    .sort();
}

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

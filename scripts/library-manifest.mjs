import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const COMPONENT_INDEX = "src/components/index.ts";
const COMPONENT_DIR = "src/components";
const STYLE_PACK_DIR = "src/components/theme-provider/style-packs";

/**
 * 从公开 barrel 读取组件目录，避免把内部目录误暴露成包入口。
 * @param {string} root 仓库根目录
 * @returns {string[]} 按 barrel 顺序排列的组件目录名
 */
export function readPublicComponentNames(root = process.cwd()) {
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
    if (!existsSync(resolve(root, COMPONENT_DIR, name, "index.ts"))) {
      throw new Error(`[starui] 组件入口缺失：${COMPONENT_DIR}/${name}/index.ts`);
    }
  }

  return names;
}

/**
 * 读取内置样式包文件名，新增包会自动获得独立子路径。
 * @param {string} root 仓库根目录
 * @returns {string[]} 样式包 id，不含 index
 */
export function readStylePackNames(root = process.cwd()) {
  return readdirSync(resolve(root, STYLE_PACK_DIR))
    .filter((file) => file.endsWith(".ts") && file !== "index.ts" && !file.includes(".test."))
    .map((file) => file.slice(0, -3))
    .sort();
}

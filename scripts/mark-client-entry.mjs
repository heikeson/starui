/**
 * @file 给组件 ESM 入口补 "use client"
 * @description esbuild 打包时会丢弃模块顶部的指令序言（只保留 "use strict"），
 * 于是源码里 70 个文件写的 "use client" 到 dist 里一个都不剩，
 * RSC 里直接导入带状态组件会报「useState only works in Client Components」。
 * 这里只给组件子路径入口补指令：根入口保持服务端可用（`cn` 等工具能在 RSC 里调用），
 * 共享 chunk 不补——入口是客户端模块，它引入的 chunk 会一并落在客户端图里。
 * 补指令会让 JS 行号整体下移一行，所以同步给 sourcemap 的 mappings 前加一个分隔符，
 * 保证调试时映射仍然准确。
 * @created 2026-12-09 20:05
 * @updated 2026-12-09 20:05
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const DIRECTIVE = '"use client";\n';
const COMPONENT_DIR = resolve("dist/components");

/**
 * 给一个入口文件补指令，并修正它的 sourcemap
 * @param file 入口 JS 路径
 * @returns 是否写入
 */
function markEntry(file) {
  const source = readFileSync(file, "utf8");
  if (source.startsWith('"use client"') || source.startsWith("'use client'")) return false;

  writeFileSync(file, DIRECTIVE + source, "utf8");

  const mapFile = `${file}.map`;
  if (existsSync(mapFile)) {
    const map = JSON.parse(readFileSync(mapFile, "utf8"));
    // mappings 里 ";" 分隔生成的每一行，前置换行等于把整体下移一行
    map.mappings = `;${map.mappings ?? ""}`;
    writeFileSync(mapFile, `${JSON.stringify(map)}\n`, "utf8");
  }
  return true;
}

if (!existsSync(COMPONENT_DIR)) {
  console.error("[starui] dist/components 不存在，先跑 tsup");
  process.exit(1);
}

let marked = 0;
for (const name of readdirSync(COMPONENT_DIR)) {
  const entry = join(COMPONENT_DIR, name, "index.js");
  if (existsSync(entry) && markEntry(entry)) marked += 1;
}

console.log(`[starui] 组件入口已补 "use client"：${marked} 个`);

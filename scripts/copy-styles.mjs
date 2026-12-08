import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

/**
 * 把 src/styles 下的 CSS 按顺序拼成 dist/styles.css。
 * 拼接而非分别拷贝：消费方只需一次 @import，顺序稳定。
 */
const SOURCES = [
  "src/styles/tokens.css",
  "src/styles/base/foundation.css",
  "src/styles/base/scrollbars.css",
  "src/styles/base/layout.css",
  "src/styles/base/effects.css",
  "src/styles/base/overlays.css",
  "src/styles/base/animations.css",
];
const TARGET = "dist/styles.css";

const chunks = [];
for (const file of SOURCES) {
  chunks.push(`/* ===== ${file} ===== */\n${(await readFile(file, "utf8")).trim()}`);
}

await mkdir(dirname(TARGET), { recursive: true });
await writeFile(TARGET, `${chunks.join("\n\n")}\n`, "utf8");

console.log(`[starui] styles → ${TARGET}`);

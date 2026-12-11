import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { readPublicComponentNames, readStylePackNames } from "./library-manifest.mjs";

const root = process.cwd();
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
const componentNames = readPublicComponentNames(root);
const stylePackNames = readStylePackNames(root);

const failures = [];
const required = [
  "dist/index.js",
  "dist/index.cjs",
  "dist/index.d.ts",
  "dist/styles.css",
  "dist/styles.standalone.css",
  "dist/style-pack.js",
  "dist/components/theme-provider/style-pack.d.ts",
  "dist/style-packs/index.js",
  "dist/components/theme-provider/style-packs/index.d.ts",
];

for (const file of required) {
  if (!existsSync(resolve(root, file))) failures.push(`缺少产物：${file}`);
}

// 发布包不只包含 dist：使用文档与公开契约要随包安装，且必须在 files 白名单里
const packageDocs = [
  "README.md",
  "CHANGELOG.md",
  "LICENSE",
  "docs/README.md",
  "docs/getting-started.md",
  "docs/contracts.md",
  "docs/hooks.md",
  "docs/theming.md",
  "docs/deprecations.md",
  "docs/components",
];
for (const file of packageDocs) {
  if (!existsSync(resolve(root, file))) failures.push(`缺少发布文档：${file}`);
  if (!Array.isArray(pkg.files) || !pkg.files.includes(file)) {
    failures.push(`package.json files 未包含发布文档：${file}`);
  }
}
if (!existsSync(resolve(root, "docs/components/button.md"))) {
  failures.push("缺少组件文档示例：docs/components/button.md");
}

for (const name of componentNames) {
  for (const file of [
    `dist/components/${name}/index.js`,
    `dist/components/${name}/index.d.ts`,
  ]) {
    if (!existsSync(resolve(root, file))) failures.push(`缺少组件产物：${file}`);
  }

  // RSC 契约：组件子路径入口必须是客户端边界，否则 useState/useContext 在服务端直接报错
  const entry = resolve(root, `dist/components/${name}/index.js`);
  if (existsSync(entry) && !readFileSync(entry, "utf8").startsWith('"use client"')) {
    failures.push(`组件入口缺少 "use client"：${name}`);
  }
}

// 根入口保持服务端可用（cn 等工具函数能在 RSC 里调用），不应被标成客户端模块
const rootEntry = readFileSync(resolve(root, "dist/index.js"), "utf8");
if (rootEntry.startsWith('"use client"')) {
  failures.push('dist/index.js 不应带 "use client"：根入口需要保留服务端可用的工具函数');
}

for (const name of stylePackNames) {
  for (const file of [
    `dist/style-packs/${name}.js`,
    `dist/components/theme-provider/style-packs/${name}.d.ts`,
  ]) {
    if (!existsSync(resolve(root, file))) failures.push(`缺少样式包产物：${file}`);
  }
}

const exportsMap = pkg.exports ?? {};
const wildcard = exportsMap["./*"];
if (wildcard?.types !== "./dist/components/*/index.d.ts") {
  failures.push("package.json exports[\"./*\"].types 未指向组件类型入口");
}
if (wildcard?.import !== "./dist/components/*/index.js") {
  failures.push("package.json exports[\"./*\"].import 未指向组件 ESM 入口");
}
if (exportsMap["./style-packs/*"]?.import !== "./dist/style-packs/*.js") {
  failures.push("package.json exports[\"./style-packs/*\"] 未指向样式包入口");
}
if (exportsMap["./styles.standalone.css"] !== "./dist/styles.standalone.css") {
  failures.push("package.json exports[\"./styles.standalone.css\"] 未指向独立样式入口");
}

const standaloneStyles = readFileSync(resolve(root, "dist/styles.standalone.css"), "utf8");
if (!standaloneStyles.includes("--star-standalone: 1")) {
  failures.push("dist/styles.standalone.css 缺少独立样式兼容层");
}
if (!standaloneStyles.includes(".items-center")) {
  failures.push("dist/styles.standalone.css 缺少预编译工具类");
}
if (!standaloneStyles.includes("--tw-border-style: solid")) {
  failures.push("dist/styles.standalone.css 缺少 Tailwind 边框变量初始化");
}
if (!standaloneStyles.includes("border: 0 solid")) {
  failures.push("dist/styles.standalone.css 缺少表单元素边框重置");
}
if (standaloneStyles.includes('@import "tailwindcss')) {
  failures.push("dist/styles.standalone.css 不应再依赖 Tailwind @import");
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

const button = await import(
  pathToFileURL(resolve(root, "dist/components/button/index.js")).href
);
if (!button.Button) {
  console.error("dist/components/button/index.js 没有导出 Button");
  process.exit(1);
}

// Node 原生 ESM 不补扩展名：dayjs 这类没有 exports 映射的依赖，子路径必须写全
// `dayjs/plugin/xxx.js`，否则 `import "@heikeson/starui"` 会直接 ERR_MODULE_NOT_FOUND。
// 这里真的用 Node 加载一次带 dayjs 的入口，把该类问题挡在发布前。
for (const entry of ["index.js", "components/time/index.js", "components/time-picker/index.js"]) {
  try {
    await import(pathToFileURL(resolve(root, "dist", entry)).href);
  } catch (error) {
    failures.push(`ESM 入口在 Node 下无法加载：dist/${entry} → ${error.code ?? error.message}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(
  `包入口校验通过：${componentNames.length} 个组件、${stylePackNames.length} 套样式包。`,
);

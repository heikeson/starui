import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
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

// 外部依赖与 tree-shaking 契约：防回退
const tsupConfig = readFileSync(resolve(root, "tsup.config.ts"), "utf8");
const externalBlock = tsupConfig.match(/external:\s*\[([\s\S]*?)\]/)?.[1] ?? "";
const configuredExternals = new Set(
  [...externalBlock.matchAll(/["']([^"']+)["']/g)].map((match) => match[1]),
);
const requiredExternals = [
  "react",
  "react-dom",
  "react/jsx-runtime",
  "react/jsx-dev-runtime",
  "react-dom/client",
  "motion",
  "motion/react",
  "dayjs",
  "recharts",
];
for (const name of requiredExternals) {
  if (!configuredExternals.has(name)) failures.push(`tsup external 缺少 ${name}`);
}

const autoExternals = ["clsx", "tailwind-merge", "class-variance-authority"];
for (const name of autoExternals) {
  if (!(name in (pkg.dependencies ?? {}))) {
    failures.push(`package.json dependencies 缺少 ${name}`);
  }
}

/**
 * 列出目录内全部文件
 * @param {string} dir 目录绝对路径
 * @returns {string[]} 文件绝对路径列表
 */
function listFiles(dir) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const target = resolve(dir, entry.name);
    if (entry.isDirectory()) files.push(...listFiles(target));
    else if (entry.isFile()) files.push(target);
  }
  return files;
}

/**
 * 取裸模块说明符对应的包名（支持 scoped 包与子路径）
 * @param {string} specifier 模块说明符
 * @returns {string} 包名
 */
function packageRoot(specifier) {
  if (!specifier.startsWith("@")) return specifier.split("/")[0];
  return specifier.split("/").slice(0, 2).join("/");
}

const bareSpecifiers = new Set();
for (const file of listFiles(resolve(root, "dist"))) {
  if (!/\.(?:js|cjs)$/.test(file)) continue;
  const code = readFileSync(file, "utf8");
  for (const pattern of [
    /^(?:import|export)\s+(?:[^;'"]*?\sfrom\s+)?['"]([^'"]+)['"]/gm,
    /\brequire\(\s*['"]([^'"]+)['"]\s*\)/g,
  ]) {
    for (const match of code.matchAll(pattern)) {
      const specifier = match[1];
      if (!specifier.startsWith(".") && !specifier.startsWith("/")) {
        bareSpecifiers.add(specifier);
      }
    }
  }
}

const allowedRoots = new Set([
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
]);
for (const specifier of bareSpecifiers) {
  if (!allowedRoots.has(packageRoot(specifier))) {
    failures.push(`产物出现未声明的外部依赖：${specifier}`);
  }
}

const expectedEmitted = [
  "react",
  "react-dom",
  "react/jsx-runtime",
  "motion/react",
  "dayjs",
  "recharts",
  ...autoExternals,
];
for (const name of expectedEmitted) {
  if (!bareSpecifiers.has(name)) {
    failures.push(`产物未以裸模块导入 ${name}，可能已被内联`);
  }
}

const sideEffects = pkg.sideEffects;
if (
  !Array.isArray(sideEffects) ||
  sideEffects.length === 0 ||
  !sideEffects.every((entry) => typeof entry === "string" && entry.endsWith(".css"))
) {
  failures.push("package.json sideEffects 只应列 CSS");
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

/**
 * 计算目标文件或目录的字节数
 * @param {string} target 文件或目录绝对路径
 * @returns {number} 字节数；不存在时为 0
 */
function sizeOf(target) {
  if (!existsSync(target)) return 0;
  const stats = statSync(target);
  if (stats.isFile()) return stats.size;
  return readdirSync(target).reduce((sum, name) => sum + sizeOf(resolve(target, name)), 0);
}

/**
 * 计算 dist 根级 JavaScript 文件总字节数
 * @returns {number} 字节数
 */
function rootJsBytes() {
  const distDir = resolve(root, "dist");
  if (!existsSync(distDir)) return 0;
  return readdirSync(distDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".js"))
    .reduce((sum, entry) => sum + statSync(resolve(distDir, entry.name)).size, 0);
}

// 体积门禁：只告警不阻断发布，阈值随有意增长同步上调
const sizeBudgets = [
  {
    label: "dist/index.cjs",
    bytes: sizeOf(resolve(root, "dist/index.cjs")),
    limit: 1_200_000,
  },
  {
    label: "dist/styles.standalone.css",
    bytes: sizeOf(resolve(root, "dist/styles.standalone.css")),
    limit: 170_000,
  },
  { label: "根级 JS 总和", bytes: rootJsBytes(), limit: 1_900_000 },
  { label: "dist 总和", bytes: sizeOf(resolve(root, "dist")), limit: 3_800_000 },
];
for (const { label, bytes, limit } of sizeBudgets) {
  if (bytes > limit) {
    console.warn(`体积超阈值（仅告警）：${label} ${bytes} > ${limit} 字节`);
  }
}

console.log(
  `包入口校验通过：${componentNames.length} 个组件、${stylePackNames.length} 套样式包。`,
);

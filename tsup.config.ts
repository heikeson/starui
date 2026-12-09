import { defineConfig, type Options } from "tsup";
import { createLibraryEntries } from "./scripts/library-entries";

/**
 * 构建配置：
 * - ESM 多入口，组件与样式包各自有子路径，开启 splitting 复用公共 chunk；
 * - CJS 只保留根入口，避免 83 个组件各复制一份共享代码；
 * - 类型声明随 ESM 入口一起产出。
 * react / react-dom 一律 external，避免被打进产物造成重复实例。
 * package.json 的 exports 必须与本配置的 entry key 一一对应。
 */
const shared: Options = {
  clean: false,
  sourcemap: false,
  minify: false,
  treeshake: true,
  target: "es2022",
  external: [
    "react",
    "react-dom",
    "react/jsx-runtime",
    "react/jsx-dev-runtime",
    "react-dom/client",
    "motion",
    "motion/react",
    "dayjs",
    "recharts",
  ],
  outExtension({ format }) {
    return { js: format === "cjs" ? ".cjs" : ".js" };
  },
};

export default defineConfig([
  {
    ...shared,
    name: "esm",
    entry: createLibraryEntries(),
    format: ["esm"],
    dts: false,
    splitting: true,
  },
  {
    ...shared,
    name: "cjs",
    entry: { index: "src/index.ts" },
    format: ["cjs"],
    dts: false,
    splitting: false,
  },
]);

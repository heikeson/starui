import { defineConfig } from "tsup";

/**
 * 构建配置：输出 ESM + CJS 与类型声明。
 * react / react-dom 一律 external，避免被打进产物造成重复实例。
 * 注意 outExtension 与 package.json 的 exports 必须一一对应。
 */
export default defineConfig({
  entry: { index: "src/index.ts" },
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: true,
  minify: false,
  treeshake: true,
  splitting: false,
  target: "es2022",
  external: ["react", "react-dom", "motion", "motion/react", "dayjs", "recharts"],
  outExtension({ format }) {
    return { js: format === "cjs" ? ".cjs" : ".js" };
  },
});

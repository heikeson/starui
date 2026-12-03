import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/**
 * 开发预览配置：只服务 playground，不参与库产物构建（库产物由 tsup 负责）。
 * root 指向 playground，因此 dev 起来直接是预览页；@starui/react 别名指向 src 入口，
 * 让 demo 能像使用已发布包一样从公开出口导入。
 */
const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: fromRoot("./playground"),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@starui/react", replacement: fromRoot("./src/index.ts") },
      { find: "@starui", replacement: fromRoot("./src") },
    ],
  },
  server: {
    port: 5173,
    strictPort: false,
    open: false,
  },
});

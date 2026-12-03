import { defineConfig } from "vitest/config";

/**
 * 测试配置：jsdom 环境 + RTL 断言扩展。
 * 不开启 globals，测试文件显式从 vitest 导入，避免污染全局类型。
 */
export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    restoreMocks: true,
    css: false,
  },
});

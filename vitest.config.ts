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
    // Windows 上全量并行时，涉及多次 pointer 交互的用例会排队到 5 秒默认超时之后；
    // 单独运行同一文件通常 1 秒内完成，这里只放宽等待上限，不放宽断言。
    testTimeout: 15000,
  },
});

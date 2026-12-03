import { spawn } from "node:child_process";
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * 启动 Vitest 的薄封装。
 * 目的：仓库可能位于 Windows 目录联接（junction）下，此时 Vite 会把 setupFiles 解析成
 * 真实路径却按联接路径读取，直接报「Cannot find module vitest.setup.ts」。
 * 先切到真实路径再启动即可规避；在普通目录（含 CI）下等同一个空操作。
 */
const root = realpathSync(process.cwd());
const cli = fileURLToPath(new URL("../node_modules/vitest/vitest.mjs", import.meta.url));

const child = spawn(process.execPath, [cli, ...process.argv.slice(2)], {
  cwd: root,
  stdio: "inherit",
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});

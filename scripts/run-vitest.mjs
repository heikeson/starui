import { spawn } from "node:child_process";
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * 启动 Vitest 的薄封装。
 * 目的：
 * 1. 仓库可能位于 Windows 目录联接（junction）下，此时 Vite 会把 setupFiles 解析成
 *    真实路径却按联接路径读取，直接报「Cannot find module vitest.setup.ts」。先切到
 *    真实路径再启动即可规避；在普通目录（含 CI）下等同一个空操作。
 * 2. Windows 下若从 `d:\...` 这类小写盘符目录启动，Vite 会把模块路径规范成 `D:`，
 *    导致 Vitest 运行时被加载两份并报「Vitest failed to find the current suite」。
 *    启动前把盘符统一成大写，保证 setupFiles 与测试文件共享同一个运行时实例。
 * @param {string} path 路径
 * @returns {string} 盘符已规范化的路径
 */
function normalizeDriveLetter(path) {
  if (process.platform !== "win32") return path;
  return /^[a-z]:/.test(path) ? path[0].toUpperCase() + path.slice(1) : path;
}

const root = normalizeDriveLetter(realpathSync(process.cwd()));
const cli = normalizeDriveLetter(
  fileURLToPath(new URL("../node_modules/vitest/vitest.mjs", import.meta.url)),
);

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

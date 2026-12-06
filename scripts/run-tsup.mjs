import { spawn } from "node:child_process";
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * 启动 tsup 的薄封装。
 * 与 run-vitest.mjs 同理：仓库位于 Windows 目录联接（junction）时，esbuild 会把
 * 入口路径解析成真实路径却按联接路径读取，导致「Cannot read directory」。
 * 先切到真实路径再启动即可规避；普通目录下等同一个空操作。
 */
const root = realpathSync(process.cwd());
const cli = fileURLToPath(new URL("../node_modules/tsup/dist/cli-default.js", import.meta.url));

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

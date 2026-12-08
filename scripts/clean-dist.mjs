import { rmSync } from "node:fs";
import { resolve } from "node:path";

/** 构建前清空 dist；tsup 的多个配置并发运行，不能各自 clean。 */
rmSync(resolve(process.cwd(), "dist"), { recursive: true, force: true });

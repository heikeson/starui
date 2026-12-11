import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const tokens = readFileSync(resolve("src/styles/tokens.css"), "utf8");
const foundation = readFileSync(resolve("src/styles/base/foundation.css"), "utf8");
const toast = readFileSync(resolve("src/components/toast/toast.tsx"), "utf8");

/** 层叠阶梯的固定顺序：数值必须严格递增 */
const LADDER = [
  "--star-z-sticky",
  "--star-z-popover",
  "--star-z-progress",
  "--star-z-picker",
  "--star-z-overlay",
  "--star-z-menu",
  "--star-z-drag",
  "--star-z-toast",
  "--star-z-cursor",
] as const;

/** 已迁到令牌里、不允许再以裸数字出现的层级 */
const RETIRED_RAW_LAYERS = ["40", "60", "65", "70", "75", "80", "100"];

function tokenValue(name: string): number {
  const match = new RegExp(`${name}:\\s*(\\d+)\\s*;`).exec(tokens);
  expect(match, `${name} 缺少声明`).not.toBeNull();
  return Number(match?.[1]);
}

function componentSources(): Array<{ file: string; source: string }> {
  const root = resolve("src/components");
  return (readdirSync(root, { recursive: true }) as string[])
    .filter((file) => file.endsWith(".tsx") && !file.includes(".test."))
    .map((file) => ({
      file: file.replace(/\\/g, "/"),
      source: readFileSync(resolve(root, file), "utf8"),
    }));
}

describe("层叠阶梯", () => {
  it("九级令牌齐全且数值严格递增", () => {
    const values = LADDER.map(tokenValue);
    for (let index = 1; index < values.length; index += 1) {
      expect(values[index], `${LADDER[index]} 应低于 ${LADDER[index - 1]}`).toBeGreaterThan(
        values[index - 1],
      );
    }
  });

  it("toast 高于右键菜单与拖拽影子，提示不会被浮层盖住", () => {
    expect(tokenValue("--star-z-toast")).toBeGreaterThan(tokenValue("--star-z-menu"));
    expect(tokenValue("--star-z-toast")).toBeGreaterThan(tokenValue("--star-z-drag"));
    expect(tokenValue("--star-z-cursor")).toBeGreaterThan(tokenValue("--star-z-toast"));
  });

  it("弹层容器与 toast 使用同一个层级令牌", () => {
    expect(foundation).toContain("z-index: var(--star-z-toast)");
    expect(toast).toContain("z-[var(--star-z-toast)]");
  });

  it("跨组件层级不再写裸数字", () => {
    const offenders: string[] = [];
    for (const { file, source } of componentSources()) {
      for (const match of source.matchAll(/(?:^|[\s:"'])(-?z-(?:\[\d+\]|\d+))/g)) {
        const value = /\[(\d+)\]/.exec(match[1])?.[1] ?? /\d+/.exec(match[1])?.[0];
        if (value && RETIRED_RAW_LAYERS.includes(value)) offenders.push(`${file}: ${match[1]}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});

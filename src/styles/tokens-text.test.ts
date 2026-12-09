import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const tokens = readFileSync(resolve("src/styles/tokens.css"), "utf8");

/** 字号阶梯：值必须与迁移前写死在组件里的任意值一致 */
const TEXT_SCALE = [
  ["--star-text-3xs", "9px"],
  ["--star-text-2xs", "10px"],
  ["--star-text-xs", "11px"],
  ["--star-text-base", "13px"],
  ["--star-text-2xl", "26px"],
] as const;

/** 已迁到令牌、不允许再以任意值出现的字号 */
const RETIRED_ARBITRARY = [
  "text-[9px]",
  "text-[10px]",
  "text-[11px]",
  "text-[13px]",
  "text-[26px]",
];

function componentSources(): Array<{ file: string; source: string }> {
  const root = resolve("src/components");
  return (readdirSync(root, { recursive: true }) as string[])
    .filter((file) => file.endsWith(".tsx") && !file.includes(".test."))
    .map((file) => ({
      file: file.replace(/\\/g, "/"),
      source: readFileSync(resolve(root, file), "utf8"),
    }));
}

describe("字号阶梯", () => {
  it("三档令牌齐全且取值与迁移前一致", () => {
    for (const [name, value] of TEXT_SCALE) {
      expect(new RegExp(`${name}:\\s*${value}`).test(tokens), name).toBe(true);
    }
  });

  it("每档都通过 @theme 映射成工具类", () => {
    for (const [name] of TEXT_SCALE) {
      const utility = name.replace("--star-text-", "--text-star-");
      expect(tokens, utility).toContain(`${utility}: var(${name})`);
    }
  });

  it("组件里不再出现这三档的任意值写法", () => {
    const offenders: string[] = [];
    for (const { file, source } of componentSources()) {
      for (const retired of RETIRED_ARBITRARY) {
        if (source.includes(retired)) offenders.push(`${file}: ${retired}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});

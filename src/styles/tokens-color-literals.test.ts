import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * 组件与共享逻辑不允许写字面色值：颜色、圆角、阴影一律由 tokens.css 的 `--star-*` 令牌承载。
 * 样式包 / 代码高亮包本身就是令牌定义处，单独排除。
 */
const EXCLUDED = [
  "theme-provider/style-packs/",
  "theme-provider/style-pack.ts",
  "theme-provider/style-pack-provider.tsx",
  "code-block/code-style-packs.ts",
  "code-block/code-style-pack.ts",
];

function stripComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
}

function sources(): Array<{ file: string; source: string }> {
  const result: Array<{ file: string; source: string }> = [];
  for (const root of ["src/components", "src/lib"]) {
    const base = resolve(root);
    const files = (readdirSync(base, { recursive: true }) as string[])
      .map((file) => file.replace(/\\/g, "/"))
      .filter((file) => /\.(ts|tsx)$/.test(file) && !/\.test\./.test(file));
    for (const file of files) {
      if (root === "src/components" && EXCLUDED.some((part) => file.includes(part))) continue;
      result.push({
        file: `${root}/${file}`,
        source: stripComments(readFileSync(resolve(base, file), "utf8")),
      });
    }
  }
  return result;
}

const LITERAL_COLOR = /#[0-9a-fA-F]{3,8}\b|rgba?\(\s*[0-9]|hsla?\(\s*[0-9]/;

describe("颜色令牌守卫", () => {
  it("组件与 lib 源码不出现字面色值", () => {
    const offenders: string[] = [];
    for (const { file, source } of sources()) {
      source.split(/\r?\n/).forEach((line, index) => {
        if (LITERAL_COLOR.test(line)) offenders.push(`${file}:${index + 1}: ${line.trim()}`);
      });
    }
    expect(offenders).toEqual([]);
  });

  it("Tag 扩展色板的默认值都在 tokens.css 中声明", () => {
    const tokens = readFileSync(resolve("src/styles/tokens.css"), "utf8");
    const tag = readFileSync(resolve("src/components/tag/tag.tsx"), "utf8");
    for (const name of ["violet", "pink", "teal", "orange", "lime", "amber", "slate"]) {
      expect(tag, name).toContain(`var(--star-tag-${name})`);
      expect(tokens, name).toMatch(new RegExp(`--star-tag-${name}:\\s*#[0-9a-fA-F]{3,8};`));
    }
  });
});

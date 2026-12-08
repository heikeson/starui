import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { readPublicComponentNames } from "../../scripts/library-entries";

const skill = readFileSync(resolve("playground/public/skill.md"), "utf8");
const registry = readFileSync(resolve("playground/registry.ts"), "utf8");

describe("消费者技能契约", () => {
  const components = readPublicComponentNames();

  it("覆盖每个组件目录", () => {
    for (const name of components) {
      expect(skill.includes(`\`${name}\``), name).toBe(true);
      expect(registry.includes(`id: "${name}"`), name).toBe(true);
    }
  });

  it("只把真实目录写成子路径", () => {
    const reserved = new Set([
      "dist",
      "styles.css",
      "styles.standalone.css",
      "style-packs",
      "style-pack",
    ]);
    const subpaths = Array.from(
      skill.matchAll(/@heikeson\/starui\/([a-z0-9.-]+)/g),
      (match) => match[1],
    );
    expect(subpaths.length).toBeGreaterThan(0);
    for (const subpath of new Set(subpaths)) {
      if (reserved.has(subpath)) continue;
      expect(components, subpath).toContain(subpath);
    }
  });

  it("保留任务入口、Provider 与样式入口", () => {
    expect(skill).toContain("Start By Task, Not By Alphabet");
    expect(skill).toContain("ToastProvider");
    expect(skill).toContain("ThemeProvider");
    expect(skill).toContain("styles.standalone.css");
    expect(skill).toContain("index.d.ts");
  });
});

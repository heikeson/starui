import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { readPublicComponentNames } from "../../scripts/library-entries";

describe("组件根钩子契约", () => {
  const components = readPublicComponentNames();
  const hooksDoc = readFileSync(resolve("docs/hooks.md"), "utf8");

  it("每个公开组件目录都输出同名 data-star 根钩子", () => {
    for (const name of components) {
      const source = readFileSync(
        resolve("src/components", name, `${name}.tsx`),
        "utf8",
      );
      const rootHook = new RegExp(`data-star-${name}(?=["'\\s=])`);
      expect(source, `${name} 缺少 data-star-${name}`).toMatch(rootHook);
    }
  });

  it("钩子文档覆盖全部公开组件目录", () => {
    for (const name of components) {
      expect(hooksDoc, `docs/hooks.md 缺少 ${name}`).toContain(`\`${name}\``);
    }
  });
});

import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import pkg from "../../package.json";
import {
  createLibraryEntries,
  readPublicComponentNames,
  readStylePackNames,
} from "../../scripts/library-entries";

describe("包入口契约", () => {
  const components = readPublicComponentNames();
  const stylePacks = readStylePackNames();
  const entries = createLibraryEntries();
  const exportsMap = pkg.exports as Record<
    string,
    string | { types?: string; import?: string; require?: string }
  >;

  it("公开 barrel 的每个组件都有源码入口与构建入口", () => {
    expect(components).toHaveLength(100);
    expect(new Set(components).size).toBe(components.length);

    for (const name of components) {
      expect(existsSync(resolve("src/components", name, "index.ts"))).toBe(true);
      expect(entries[`components/${name}/index`]).toBe(`src/components/${name}/index.ts`);
    }
  });

  it("发布包包含使用文档与公开契约", () => {
    const docs = [
      "README.md",
      "CHANGELOG.md",
      "LICENSE",
      "docs/README.md",
      "docs/getting-started.md",
      "docs/contracts.md",
      "docs/hooks.md",
      "docs/theming.md",
      "docs/deprecations.md",
      "docs/components",
    ];
    const files = pkg.files ?? [];

    for (const file of docs) {
      expect(files, `package.json files 缺少 ${file}`).toContain(file);
      expect(existsSync(resolve(file)), `发布文件不存在：${file}`).toBe(true);
    }
    expect(existsSync(resolve("docs/components/button.md"))).toBe(true);
  });

  it("根入口、组件、样式包与运行时契约都进入同一张构建表", () => {
    expect(entries.index).toBe("src/index.ts");
    expect(entries["style-pack"]).toBe("src/components/theme-provider/style-pack.ts");
    expect(Object.keys(entries)).toHaveLength(components.length + stylePacks.length + 3);
  });

  it("package exports 让根入口保持兼容，并让组件走 ESM 子路径", () => {
    expect(exportsMap["."]).toMatchObject({
      import: "./dist/index.js",
      require: "./dist/index.cjs",
    });
    expect(exportsMap["./*"]).toEqual({
      types: "./dist/components/*/index.d.ts",
      import: "./dist/components/*/index.js",
    });
    expect(exportsMap["./style-packs/*"]).toEqual({
      types: "./dist/components/theme-provider/style-packs/*.d.ts",
      import: "./dist/style-packs/*.js",
    });
    expect(exportsMap["./styles.standalone.css"]).toBe(
      "./dist/styles.standalone.css",
    );
  });
});

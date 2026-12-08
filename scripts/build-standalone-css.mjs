import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { compile } from "tailwindcss";
import { Scanner } from "@tailwindcss/oxide";

/**
 * 生成不依赖 Tailwind 的独立样式入口。
 *
 * `styles.css` 只包含令牌与基础层，组件里的工具类由消费端 Tailwind 生成。
 * 这个脚本在构建期扫描 dist，把组件实际用到的工具类预编译进
 * `styles.standalone.css`，让非 Tailwind 项目也能安装即用。
 *
 * 输出刻意不包含 Tailwind Preflight，只补组件需要的低优先级兼容 reset，
 * 避免把完整的全局重置带进宿主项目。
 */
const root = process.cwd();
const require = createRequire(import.meta.url);
const baseStyles = await readFile(resolve(root, "dist/styles.css"), "utf8");

const themePath = require.resolve("tailwindcss/theme.css");
const utilitiesPath = require.resolve("tailwindcss/utilities.css");

const scanner = new Scanner({
  sources: [{ base: root, pattern: "dist/**/*.{js,mjs,cjs}", negated: false }],
});
const candidates = scanner.scan();

const compatibilityReset = `
@layer base {
  /* StarUI standalone compatibility reset */
  :root {
    --star-standalone: 1;
  }

  *,
  ::before,
  ::after {
    box-sizing: border-box;
    /* Tailwind v4 的 border 工具类读取这个变量，值由 Preflight 提供 */
    --tw-border-style: solid;
  }

  html {
    line-height: 1.5;
    -webkit-text-size-adjust: 100%;
    tab-size: 4;
    font-family: var(--star-font-sans);
  }

  body {
    margin: 0;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  blockquote,
  dl,
  dd,
  figure,
  pre {
    margin: 0;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-size: inherit;
    font-weight: inherit;
  }

  ol,
  ul,
  menu {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    color: inherit;
    text-decoration: inherit;
  }

  button,
  input,
  select,
  optgroup,
  textarea,
  ::file-selector-button {
    font: inherit;
    font-feature-settings: inherit;
    font-variation-settings: inherit;
    color: inherit;
    border-radius: 0;
    border: 0 solid;
    background-color: transparent;
    opacity: 1;
  }

  button,
  input:where([type="button"], [type="reset"], [type="submit"]),
  ::file-selector-button {
    appearance: button;
  }

  ::placeholder {
    color: color-mix(in oklab, currentcolor 50%, transparent);
  }

  textarea {
    resize: vertical;
  }

  table {
    text-indent: 0;
    border-color: inherit;
    border-collapse: collapse;
  }

  img,
  svg,
  video,
  canvas,
  audio,
  iframe,
  embed,
  object {
    display: block;
    vertical-align: middle;
  }

  img,
  video {
    max-width: 100%;
    height: auto;
  }

  code,
  kbd,
  samp,
  pre {
    font-family: var(--star-font-mono);
    font-size: 1em;
  }

  [hidden]:where(:not([hidden="until-found"])) {
    display: none !important;
  }
}
`;

const input = [
  "@layer theme, base, components, utilities;",
  '@import "tailwindcss/theme.css" layer(theme);',
  '@import "tailwindcss/utilities.css" layer(utilities);',
  compatibilityReset,
  baseStyles,
].join("\n");

const compiler = await compile(input, {
  base: root,
  loadStylesheet: async (id, base) => {
    if (id === "tailwindcss/theme.css") {
      return {
        path: themePath,
        base: themePath.replace(/theme\.css$/, ""),
        content: await readFile(themePath, "utf8"),
      };
    }
    if (id === "tailwindcss/utilities.css") {
      return {
        path: utilitiesPath,
        base: utilitiesPath.replace(/utilities\.css$/, ""),
        content: await readFile(utilitiesPath, "utf8"),
      };
    }

    const path = resolve(base, id);
    return { path, base, content: await readFile(path, "utf8") };
  },
});

const output = compiler.build(candidates);
const target = resolve(root, "dist/styles.standalone.css");
const header =
  "/*! StarUI standalone CSS: precompiled utilities for non-Tailwind projects. " +
  "Use @heikeson/starui/styles.standalone.css. */\n";

await writeFile(target, `${header}${output}`, "utf8");
console.log(
  `[starui] standalone styles → dist/styles.standalone.css (${candidates.length} candidates)`,
);

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  CodeBlock,
  resolveCodeStyleSelection,
  tokenizeCode,
} from "./code-block";
import { CodeStyleProvider } from "./code-style-provider";
import { defineCodeStylePack } from "./code-style-pack";
import { BUILTIN_CODE_STYLE_PACKS } from "./code-style-packs";
import { ThemeProvider } from "../theme-provider";

describe("CodeBlock", () => {
  afterEach(() => {
    delete document.documentElement.dataset.theme;
    document.documentElement.classList.remove("dark", "light");
  });

  it("tokenizeCode 区分关键字、字符串、注释与数字", () => {
    const tokens = tokenizeCode('const answer = "42"; // note', "ts");
    expect(tokens.some((token) => token.type === "keyword" && token.value === "const")).toBe(true);
    expect(tokens.some((token) => token.type === "string" && token.value === '"42"')).toBe(true);
    expect(tokens.some((token) => token.type === "comment" && token.value === "// note")).toBe(true);
  });

  it("代码块覆盖宿主的选中态，保留语法色而不是压成页面 fg", () => {
    const css = readFileSync(resolve("src/styles/base/foundation.css"), "utf8");
    expect(css).toContain("[data-star-code-block] ::selection");
    expect(css).toContain("color: var(--star-code-fg)");
    expect(css).toContain("--star-code-selection");
  });

  it("渲染行号与高亮行", () => {
    const { container } = render(<CodeBlock code={"const a = 1;\nconst b = 2;"} highlight={[2]} />);
    expect(container.querySelectorAll("span[aria-hidden='true']")).toHaveLength(2);
    expect(container.querySelector('[data-highlight="true"]')).not.toBeNull();
    expect(container.firstElementChild).toHaveAttribute("data-language", "tsx");
    expect(container.firstElementChild).toHaveAttribute("data-code-theme", "dark");
    expect(container.firstElementChild).not.toHaveAttribute("data-theme");
  });

  it("lineNumbers=false 不渲染行号", () => {
    const { container } = render(<CodeBlock code="const a = 1;" lineNumbers={false} />);
    expect(container.querySelectorAll("span[aria-hidden='true']")).toHaveLength(0);
  });

  it("copyable=false 且无标题时不渲染工具栏", () => {
    const { container } = render(<CodeBlock code="npm i" language="bash" copyable={false} />);
    expect(screen.queryByRole("button", { name: "复制" })).toBeNull();
    expect(container.querySelector(".border-b")).toBeNull();
  });

  it("复制成功后切换文案", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<CodeBlock code="npm i" language="bash" />);
    fireEvent.click(screen.getByRole("button", { name: "复制" }));
    expect(writeText).toHaveBeenCalledWith("npm i");
    expect(await screen.findByRole("button", { name: "已复制" })).toBeVisible();
  });

  it("maxHeight 传给滚动容器", () => {
    const { container } = render(<CodeBlock code={"a\nb"} maxHeight="12rem" />);
    const scroll = container.querySelector("[data-star-scroll]") as HTMLElement;
    expect(scroll.style.maxHeight).toBe("12rem");
    expect(scroll).toHaveClass("overflow-y-auto");
    expect(scroll).toHaveAttribute("data-orientation", "vertical");
    expect(scroll).not.toHaveClass("overscroll-contain");
  });

  it("maxHeight=false 不封顶，完全按内容自动高度", () => {
    const { container } = render(<CodeBlock code={"a\nb"} maxHeight={false} />);
    const scroll = container.querySelector("[data-star-scroll]") as HTMLElement;
    expect(scroll.style.maxHeight).toBe("");
  });

  it("默认自动换行，wrap=false 时横向延伸", () => {
    const { container, rerender } = render(<CodeBlock code="const a = 1;" />);
    expect(container.querySelector("pre")).toHaveClass("whitespace-pre-wrap");
    expect(container.querySelector("[data-star-scroll]")).toHaveAttribute(
      "data-orientation",
      "vertical",
    );

    rerender(<CodeBlock code="const a = 1;" wrap={false} />);
    expect(container.querySelector("pre")).toHaveClass("whitespace-pre");
    expect(container.querySelector("[data-star-scroll]")).toHaveAttribute(
      "data-orientation",
      "both",
    );
  });

  it("codeStyle 切换令牌并注入内置包 CSS", () => {
    const { container } = render(<CodeBlock code="const a = 1;" codeStyle="paper" />);
    expect(container.firstElementChild).toHaveAttribute("data-star-code-style", "paper");
    expect(container.firstElementChild).toHaveAttribute("data-code-theme", "light");
    expect(container.firstElementChild).toHaveAttribute("data-code-theme-mode", "dark");
    expect(container.querySelector("[data-star-code-style-pack='paper']")?.textContent).toContain(
      "--star-code-bg:#f8f7f3",
    );
  });

  it("theme=auto 跟随宿主 .dark 与 data-theme", () => {
    document.documentElement.classList.add("dark");
    const { container, rerender } = render(<CodeBlock code="const a = 1;" theme="auto" />);
    expect(container.firstElementChild).toHaveAttribute("data-code-theme-mode", "auto");
    expect(container.firstElementChild).toHaveAttribute("data-code-theme", "dark");
    expect(container.firstElementChild).toHaveAttribute("data-star-code-style", "midnight");

    document.documentElement.classList.remove("dark");
    document.documentElement.dataset.theme = "light";
    rerender(<CodeBlock code="const a = 1;" theme="auto" />);
    expect(container.firstElementChild).toHaveAttribute("data-code-theme", "light");
    expect(container.firstElementChild).toHaveAttribute("data-star-code-style", "paper");
  });

  it("theme=auto 在无宿主标记时跟随系统偏好", () => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: query === "(prefers-color-scheme: dark)",
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;
    try {
      const { container } = render(<CodeBlock code="const a = 1;" theme="auto" />);
      expect(container.firstElementChild).toHaveAttribute("data-code-theme", "dark");
      expect(container.firstElementChild).toHaveAttribute("data-star-code-style", "midnight");
    } finally {
      window.matchMedia = original;
    }
  });

  it("theme=auto 跟随最近的 ThemeProvider 暗色作用域", () => {
    const { container } = render(
      <ThemeProvider colorScheme="dark">
        <CodeBlock code="const a = 1;" theme="auto" />
      </ThemeProvider>,
    );
    expect(container.querySelector("[data-star-code-block]")).toHaveAttribute(
      "data-code-theme",
      "dark",
    );
    expect(container.querySelector("[data-star-code-block]")).toHaveAttribute(
      "data-star-code-style",
      "midnight",
    );
  });

  it("显式 codeStyle 优先于 theme 的明暗映射", () => {
    const { container } = render(
      <CodeBlock code="const a = 1;" theme="light" codeStyle="nord" />,
    );
    expect(container.firstElementChild).toHaveAttribute("data-star-code-style", "nord");
    expect(container.firstElementChild).toHaveAttribute("data-code-theme", "dark");
    expect(container.firstElementChild).toHaveAttribute("data-code-theme-mode", "light");
  });

  it("内置代码样式包 id 唯一且覆盖明暗两套", () => {
    const ids = BUILTIN_CODE_STYLE_PACKS.map((pack) => pack.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(
      expect.arrayContaining(["midnight", "paper", "nord", "github-dark", "github-light"]),
    );
    expect(BUILTIN_CODE_STYLE_PACKS.some((pack) => pack.tone === "light")).toBe(true);
    expect(BUILTIN_CODE_STYLE_PACKS.some((pack) => pack.tone === "dark")).toBe(true);
  });

  it("Provider 注册的自定义代码样式包可直接指定", () => {
    const custom = defineCodeStylePack({
      id: "custom",
      label: "自定义",
      tone: "dark",
      vars: { bg: "#101010", keyword: "#ff00aa" },
    });
    const { container } = render(
      <CodeStyleProvider packs={[custom]}>
        <CodeBlock code="const a = 1;" codeStyle="custom" />
      </CodeStyleProvider>,
    );

    expect(container.querySelector("[data-star-code-block]")).toHaveAttribute(
      "data-star-code-style",
      "custom",
    );
    expect(container.querySelector("[data-star-code-style-packs]")?.textContent).toContain(
      "--star-code-keyword:#ff00aa",
    );
    expect(container.querySelector("[data-star-code-style-pack='custom']")).toBeNull();
  });

  it("codeStyle 映射按当前亮暗选择", () => {
    const selection = { light: "github-light", dark: "github-dark" };
    expect(resolveCodeStyleSelection(selection, "light")).toEqual({
      id: "github-light",
      source: "light",
    });
    expect(resolveCodeStyleSelection(selection, "dark")).toEqual({
      id: "github-dark",
      source: "dark",
    });
    expect(resolveCodeStyleSelection(undefined, "dark")).toEqual({ source: "theme" });
  });

  it("材质主题映射优先于亮暗映射", () => {
    const selection = {
      light: "github-light",
      dark: "github-dark",
      surface: { sketch: "sketch", tech: "terminal" },
    };
    expect(resolveCodeStyleSelection(selection, "dark", "sketch")).toEqual({
      id: "sketch",
      source: "surface",
    });
    expect(resolveCodeStyleSelection(selection, "light", "tech")).toEqual({
      id: "terminal",
      source: "surface",
    });
    expect(resolveCodeStyleSelection(selection, "light", "pixel")).toEqual({
      id: "github-light",
      source: "light",
    });
  });

  it("codeStyle 映射随宿主亮暗切换渲染", () => {
    document.documentElement.classList.add("dark");
    const { container, rerender } = render(
      <CodeBlock code="const a = 1;" theme="auto" codeStyle={{ light: "paper", dark: "nord" }} />,
    );
    expect(container.firstElementChild).toHaveAttribute("data-star-code-style", "nord");
    expect(container.firstElementChild).toHaveAttribute("data-code-style-source", "dark");

    document.documentElement.classList.remove("dark");
    document.documentElement.dataset.theme = "light";
    rerender(
      <CodeBlock code="const a = 1;" theme="auto" codeStyle={{ light: "paper", dark: "nord" }} />,
    );
    expect(container.firstElementChild).toHaveAttribute("data-star-code-style", "paper");
    expect(container.firstElementChild).toHaveAttribute("data-code-style-source", "light");
  });

  it("codeStyle 映射跟随最近一层材质主题", () => {
    const { container } = render(
      <div data-star-surface="sketch">
        <CodeBlock
          code="const a = 1;"
          theme="light"
          codeStyle={{ light: "paper", surface: { sketch: "sketch" } }}
        />
      </div>,
    );
    const block = container.querySelector("[data-star-code-block]");
    expect(block).toHaveAttribute("data-star-code-style", "sketch");
    expect(block).toHaveAttribute("data-code-style-source", "surface");
    expect(block).toHaveAttribute("data-code-surface", "sketch");
  });

  it("材质主题映射未命中时回退主题默认包", () => {
    const { container } = render(
      <div data-star-surface="pixel">
        <CodeBlock
          code="const a = 1;"
          theme="dark"
          codeStyle={{ surface: { sketch: "sketch" } }}
        />
      </div>,
    );
    const block = container.querySelector("[data-star-code-block]");
    expect(block).toHaveAttribute("data-star-code-style", "midnight");
    expect(block).toHaveAttribute("data-code-style-source", "theme");
  });
});

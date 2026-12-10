import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "../button";
import { STAR_PALETTES, ThemeProvider } from "./theme-provider";
import { StylePackProvider } from "./style-pack-provider";

describe("ThemeProvider", () => {
  it("按作用域写入亮色令牌覆盖", () => {
    const { container } = render(
      <ThemeProvider tokens={{ primary: "#123456", "primary-fg": "#ffffff" }}>
        <Button>按钮</Button>
      </ThemeProvider>,
    );

    const style = container.querySelector("style");
    expect(style?.textContent).toContain("--star-primary:#123456;");
    expect(style?.textContent).toContain("--star-primary-fg:#ffffff;");
    expect(container.querySelector("[data-star-theme]")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "按钮" })).toBeInTheDocument();
  });

  it("暗色令牌挂在 .dark 作用域上", () => {
    const { container } = render(
      <ThemeProvider colorScheme="dark" darkTokens={{ bg: "#000000" }}>
        <span>内容</span>
      </ThemeProvider>,
    );

    const style = container.querySelector("style");
    expect(style?.textContent).toContain(".dark");
    expect(style?.textContent).toContain("--star-bg:#000000;");
    expect(container.querySelector("[data-star-theme]")).toHaveClass("dark");
  });

  it("palette 写入 data 属性，且每个作用域可独立选择预设", () => {
    const { container, rerender } = render(
      <ThemeProvider palette="indigo">
        <span>内容</span>
      </ThemeProvider>,
    );

    expect(container.querySelector("[data-star-theme]")).toHaveAttribute(
      "data-star-palette",
      "indigo",
    );
    expect(STAR_PALETTES).toContain("indigo");

    rerender(
      <ThemeProvider
        activeScope="warm"
        scopes={[
          { name: "cool", palette: "ocean" },
          { name: "warm", palette: "amber" },
        ]}
      >
        <span>内容</span>
      </ThemeProvider>,
    );
    expect(container.querySelector("[data-star-theme]")).toHaveAttribute(
      "data-star-palette",
      "amber",
    );
  });

  it("design 覆盖圆角、字体、阴影与动效，数字自动补单位", () => {
    const { container } = render(
      <ThemeProvider
        design={{
          radius: { sm: 4, md: "0.75rem" },
          fonts: { sans: '"Test Sans", sans-serif' },
          shadows: { card: "0 0 0 1px red" },
          motion: { duration: 240, "ease-out": "linear" },
          vars: { "card-pad": "2rem" },
        }}
      >
        <span>内容</span>
      </ThemeProvider>,
    );

    const css = container.querySelector("style")?.textContent ?? "";
    expect(css).toContain("--star-radius-sm:4px;");
    expect(css).toContain("--star-radius-md:0.75rem;");
    expect(css).toContain('--star-font-sans:"Test Sans", sans-serif;');
    expect(css).toContain("--star-shadow-card:0 0 0 1px red;");
    expect(css).toContain("--star-duration:240ms;");
    expect(css).toContain("--star-ease-out:linear;");
    expect(css).toContain("--star-card-pad:2rem;");
  });

  it("shape 写入 data-star-shape，default 不输出属性", () => {
    const { container, rerender } = render(
      <ThemeProvider shape="soft">
        <span>内容</span>
      </ThemeProvider>,
    );
    expect(container.querySelector("[data-star-theme]")).toHaveAttribute(
      "data-star-shape",
      "soft",
    );

    rerender(
      <ThemeProvider shape="default">
        <span>内容</span>
      </ThemeProvider>,
    );
    expect(container.querySelector("[data-star-theme]")).not.toHaveAttribute(
      "data-star-shape",
    );
  });

  it("surface 写入 data-star-surface，default 不输出属性", () => {
    const { container, rerender } = render(
      <ThemeProvider surface="sketch">
        <span>内容</span>
      </ThemeProvider>,
    );
    expect(container.querySelector("[data-star-theme]")).toHaveAttribute(
      "data-star-surface",
      "sketch",
    );
    expect(container.querySelector("[data-star-theme]")).toHaveAttribute(
      "data-star-surface-boundary",
    );

    rerender(
      <ThemeProvider surface="default">
        <span>内容</span>
      </ThemeProvider>,
    );
    expect(container.querySelector("[data-star-theme]")).not.toHaveAttribute(
      "data-star-surface",
    );
  });

  it("作用域可各自选择表面风格", () => {
    const { container } = render(
      <ThemeProvider
        activeScope="tech"
        scopes={[
          { name: "sketch", surface: "sketch" },
          { name: "tech", surface: "tech" },
        ]}
      >
        <span>内容</span>
      </ThemeProvider>,
    );
    expect(container.querySelector("[data-star-theme]")).toHaveAttribute(
      "data-star-surface",
      "tech",
    );
  });

  it("每个 ThemeProvider 都是表面边界，嵌套材质不会继承外层作用域", () => {
    const { container } = render(
      <ThemeProvider surface="sketch">
        <div data-testid="outer-content">
          <ThemeProvider surface="tech">
            <span data-testid="inner-content">内容</span>
          </ThemeProvider>
          <ThemeProvider>
            <span data-testid="default-content">默认</span>
          </ThemeProvider>
        </div>
      </ThemeProvider>,
    );

    const providers = container.querySelectorAll("[data-star-theme-provider]");
    expect(providers).toHaveLength(3);
    providers.forEach((provider) => {
      expect(provider).toHaveAttribute("data-star-surface-boundary");
    });
    expect(screen.getByTestId("inner-content")).toBeInTheDocument();
    expect(screen.getByTestId("default-content")).toBeInTheDocument();
  });

  it("作用域可各自选择形状与设计令牌", () => {
    const { container } = render(
      <ThemeProvider
        activeScope="sharp"
        scopes={[
          { name: "soft", shape: "soft" },
          { name: "sharp", shape: "sharp", design: { radius: { lg: 2 } } },
        ]}
      >
        <span>内容</span>
      </ThemeProvider>,
    );

    const root = container.querySelector("[data-star-theme]");
    expect(root).toHaveAttribute("data-star-shape", "sharp");
    expect(container.querySelector("style")?.textContent).toContain(
      '--star-radius-lg:2px;',
    );
  });

  it("令牌值想跳出声明会被拒绝，不会拼进样式表", () => {
    // 包一层空 StylePackProvider：避免内置样式包的 <style> 混进断言
    const { container } = render(
      <StylePackProvider packs={[]}>
        <ThemeProvider tokens={{ primary: "red;background:url(//evil.example)" }}>
          <span>内容</span>
        </ThemeProvider>
      </StylePackProvider>,
    );

    expect(container.querySelector("style")).toBeNull();
  });

  it("令牌值里的 </style> 不会逃出样式标签", () => {
    const { container } = render(
      <StylePackProvider packs={[]}>
        <ThemeProvider tokens={{ primary: '#fff</style><img src="x" onerror="alert(1)">' }}>
          <span>内容</span>
        </ThemeProvider>
      </StylePackProvider>,
    );

    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("style")?.textContent ?? "").not.toContain("</style>");
  });

  it("设计令牌的 vars 逃生口同样拒绝跳出规则的值", () => {
    const { container } = render(
      <StylePackProvider packs={[]}>
        <ThemeProvider design={{ vars: { "card-pad": "1rem}body{background:url(//evil)" } }}>
          <span>内容</span>
        </ThemeProvider>
      </StylePackProvider>,
    );

    expect(container.querySelector("style")).toBeNull();
  });
});

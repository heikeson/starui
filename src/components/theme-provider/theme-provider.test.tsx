import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "../button";
import { STAR_PALETTES, ThemeProvider } from "./theme-provider";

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
});

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "../button";
import { ThemeProvider } from "./theme-provider";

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
});

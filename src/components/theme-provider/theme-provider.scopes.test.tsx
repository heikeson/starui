import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { ThemeProvider } from "./theme-provider";

describe("ThemeProvider 并联主题", () => {
  it("scopes 注册多套令牌并标记当前作用域", () => {
    const { container } = render(
      <ThemeProvider
        activeScope="amber"
        scopes={[
          { name: "violet", tokens: { primary: "#7c3aed" } },
          { name: "amber", tokens: { primary: "#d97706" } },
        ]}
      >
        <span>内容</span>
      </ThemeProvider>,
    );
    const node = container.querySelector("[data-star-scope]") as HTMLElement;
    expect(node).toHaveAttribute("data-star-scope", "amber");
    expect(container.querySelector("style")?.textContent).toContain("--star-primary:#7c3aed;");
    expect(container.querySelector("style")?.textContent).toContain("--star-primary:#d97706;");
  });

  it("activeScope 切换只改 data 属性", () => {
    const { container, rerender } = render(
      <ThemeProvider
        activeScope="violet"
        scopes={[{ name: "violet", tokens: { primary: "#7c3aed" } }, { name: "teal", tokens: { primary: "#0f766e" } }]}
      >
        <span>内容</span>
      </ThemeProvider>,
    );
    expect(container.querySelector("[data-star-scope]")).toHaveAttribute("data-star-scope", "violet");
    rerender(
      <ThemeProvider
        activeScope="teal"
        scopes={[{ name: "violet", tokens: { primary: "#7c3aed" } }, { name: "teal", tokens: { primary: "#0f766e" } }]}
      >
        <span>内容</span>
      </ThemeProvider>,
    );
    expect(container.querySelector("[data-star-scope]")).toHaveAttribute("data-star-scope", "teal");
  });
});

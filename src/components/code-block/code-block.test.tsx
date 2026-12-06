import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CodeBlock, tokenizeCode } from "./code-block";

describe("CodeBlock", () => {
  it("tokenizeCode 区分关键字、字符串、注释与数字", () => {
    const tokens = tokenizeCode('const answer = "42"; // note', "ts");
    expect(tokens.some((token) => token.type === "keyword" && token.value === "const")).toBe(true);
    expect(tokens.some((token) => token.type === "string" && token.value === '"42"')).toBe(true);
    expect(tokens.some((token) => token.type === "comment" && token.value === "// note")).toBe(true);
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
    expect(scroll).toHaveClass("overflow-auto");
    expect(scroll).toHaveAttribute("data-orientation", "both");
    expect(scroll).not.toHaveClass("overscroll-contain");
  });
});

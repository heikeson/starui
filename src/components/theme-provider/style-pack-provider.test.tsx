import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "./theme-provider";
import {
  StylePackProvider,
  useStylePacks,
} from "./style-pack-provider";
import { defineStylePack } from "./style-pack";

const first = defineStylePack({
  id: "first",
  label: "First",
  design: {
    colors: { primary: "#123456" },
  },
  css: '[data-star-surface="first"] { color: red; }',
});
const second = defineStylePack({
  id: "second",
  label: "Second",
  css: '[data-star-surface="second"] { color: blue; }',
});

function Probe() {
  const { packs, register, unregister } = useStylePacks();
  return (
    <div>
      <span data-testid="ids">{packs.map((pack) => pack.id).join(",")}</span>
      <button type="button" onClick={() => register(second)}>
        添加
      </button>
      <button type="button" onClick={() => unregister("first")}>
        移除
      </button>
    </div>
  );
}

describe("StylePackProvider", () => {
  it("注入所有包 CSS，并支持运行时增删", () => {
    const { container } = render(
      <StylePackProvider packs={[first]}>
        <Probe />
      </StylePackProvider>,
    );

    expect(screen.getByTestId("ids")).toHaveTextContent("first");
    expect(container.querySelector("[data-star-style-packs]")?.textContent).toContain(
      '[data-star-surface="first"]',
    );
    expect(container.querySelector("[data-star-style-packs]")?.textContent).toContain(
      "--star-primary:#123456",
    );

    fireEvent.click(screen.getByRole("button", { name: "添加" }));
    expect(screen.getByTestId("ids")).toHaveTextContent("first,second");
    expect(container.querySelector("[data-star-style-packs]")?.textContent).toContain(
      '[data-star-surface="second"]',
    );

    fireEvent.click(screen.getByRole("button", { name: "移除" }));
    expect(screen.getByTestId("ids")).toHaveTextContent("second");
    expect(container.querySelector("[data-star-style-packs]")?.textContent).not.toContain(
      '[data-star-surface="first"]',
    );
  });

  it("独立 ThemeProvider 自动注入内置包 CSS", () => {
    const { container } = render(
      <ThemeProvider surface="sketch">
        <span>内容</span>
      </ThemeProvider>,
    );
    const css = container.querySelector("[data-star-style-packs]")?.textContent ?? "";
    expect(css).toContain('[data-star-surface="sketch"]');
    expect(css).toContain("Segoe Print");
    expect(container.querySelector("[data-star-theme]")).toHaveAttribute(
      "data-star-surface",
      "sketch",
    );
  });

  it("inject 只注入指定包，注册表仍保留全部", () => {
    const { container } = render(
      <StylePackProvider packs={[first, second]} inject="second">
        <Probe />
      </StylePackProvider>,
    );

    const css = container.querySelector("[data-star-style-packs]")?.textContent ?? "";
    expect(css).toContain('[data-star-surface="second"]');
    expect(css).not.toContain('[data-star-surface="first"]');
    expect(screen.getByTestId("ids")).toHaveTextContent("first,second");
  });

  it("inject 传空数组时不注入任何包", () => {
    const { container } = render(
      <StylePackProvider packs={[first, second]} inject={[]}>
        <Probe />
      </StylePackProvider>,
    );

    expect(container.querySelector("[data-star-style-packs]")).toBeNull();
    expect(screen.getByTestId("ids")).toHaveTextContent("first,second");
  });
});

import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "./theme-provider";
import {
  StylePackProvider,
  useStylePacks,
} from "./style-pack-provider";
import { defineStylePack } from "./style-pack";
import { BUILTIN_STYLE_PACKS } from "./style-packs";
import { sketchStylePack } from "./style-packs/sketch";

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

  it("不传 packs 时不自动注册内置包", () => {
    const { container } = render(
      <StylePackProvider>
        <Probe />
      </StylePackProvider>,
    );
    expect(screen.getByTestId("ids")).toBeEmptyDOMElement();
    expect(container.querySelector("[data-star-style-packs]")).toBeNull();
  });

  it("独立 ThemeProvider 只注入显式传入的材质包", () => {
    const { container } = render(
      <ThemeProvider surface="sketch" stylePacks={[sketchStylePack]}>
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
    expect(css).not.toContain('[data-star-surface="pixel"]');
  });

  it("内置包覆盖 15 套材质，并声明各自的明暗支持", () => {
    expect(BUILTIN_STYLE_PACKS).toHaveLength(15);
    expect(BUILTIN_STYLE_PACKS.map((pack) => pack.id)).toEqual(
      expect.arrayContaining([
        "plain",
        "sketch",
        "tech",
        "pixel",
        "brutal",
        "neumorphic",
        "organic",
        "vintage",
        "geometric",
        "comic",
        "cel",
        "clay",
        "notion",
        "liquid-glass",
        "macos",
      ]),
    );
    for (const pack of BUILTIN_STYLE_PACKS) {
      expect(["light", "dark", "both"], pack.id).toContain(pack.tone);
      expect(pack.css, pack.id).toBeTruthy();
      expect(pack.labelEn, pack.id).toBeTruthy();
      expect(pack.descriptionEn, pack.id).toBeTruthy();
      expect(pack.labelEn, pack.id).not.toMatch(/[\u4e00-\u9fff]/);
      expect(pack.descriptionEn, pack.id).not.toMatch(/[\u4e00-\u9fff]/);
    }
    expect(BUILTIN_STYLE_PACKS.find((pack) => pack.id === "macos")?.tone).toBe("dark");
    expect(BUILTIN_STYLE_PACKS.find((pack) => pack.id === "notion")?.tone).toBe("both");
  });

  it("StylePackProvider 自动挂载装饰定义层", () => {
    const { container } = render(
      <StylePackProvider packs={[first]}>
        <span>内容</span>
      </StylePackProvider>,
    );
    expect(container.querySelector("[data-star-ornament-defs]")).not.toBeNull();
    expect(container.querySelector("filter#star-liquid-refraction")).not.toBeNull();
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

  it("包内 CSS 里的 </style> 被转义，不会逃出样式标签", () => {
    const tricky = defineStylePack({
      id: "tricky",
      label: "Tricky",
      css: '</style><img src="x" onerror="alert(1)">',
    });

    const { container } = render(
      <StylePackProvider packs={[tricky]}>
        <span>内容</span>
      </StylePackProvider>,
    );

    expect(container.querySelector("img")).toBeNull();
    const css = container.querySelector("[data-star-style-packs]")?.textContent ?? "";
    expect(css).not.toContain("</style>");
    expect(css).toContain("<\\/style");
  });
});

import { describe, expect, it, vi } from "vitest";
import {
  StylePackRegistry,
  defineStylePack,
  stylePackCss,
  stylePackIconCss,
  stylePackTokenCss,
} from "./style-pack";
import { BUILTIN_STYLE_PACKS } from "./style-packs";
import { ICON_NAMES } from "../icon/icon";

const demo = defineStylePack({
  id: "demo",
  label: "演示",
  css: '[data-star-surface="demo"] { color: red; }',
});

describe("样式包注册表", () => {
  it("校验 id 与空 CSS，default 为保留字", () => {
    expect(() => defineStylePack({ id: "Bad Id", label: "x", css: "a{}" })).toThrow();
    expect(() => defineStylePack({ id: "default", label: "x", css: "a{}" })).toThrow();
    expect(() => defineStylePack({ id: "empty", label: "x", css: "  " })).toThrow();
    expect(() =>
      defineStylePack({
        id: "invalid-reference",
        label: "x",
        icons: { logo: { pack: "Bad Pack", name: "logo" } },
      }),
    ).toThrow();
  });

  it("注册、替换与注销，并维护顺序", () => {
    const registry = new StylePackRegistry([
      { id: "one", label: "一", css: "a{}" },
      { id: "two", label: "二", css: "b{}" },
    ]);
    const listener = vi.fn();
    const unsubscribe = registry.subscribe(listener);

    registry.register({ id: "three", label: "三", css: "c{}" });
    expect(registry.list().map((pack) => pack.id)).toEqual(["one", "two", "three"]);

    registry.register({ id: "one", label: "一改", css: "a{color:red}" });
    expect(registry.get("one")?.label).toBe("一改");
    expect(registry.list().map((pack) => pack.id)).toEqual(["one", "two", "three"]);

    registry.unregister("two");
    expect(registry.has("two")).toBe(false);
    expect(listener).toHaveBeenCalledTimes(3);

    unsubscribe();
    registry.unregister("three");
    expect(listener).toHaveBeenCalledTimes(3);
  });

  it("replace 内容相同时不触发订阅，toCss 拼接全部包", () => {
    const registry = new StylePackRegistry([demo]);
    const listener = vi.fn();
    registry.subscribe(listener);

    registry.replace([demo]);
    expect(listener).not.toHaveBeenCalled();
    expect(registry.toCss()).toContain('[data-star-surface="demo"]');
  });

  it("把包自带的颜色与形状令牌展开为作用域，并生成暗色覆盖", () => {
    const themed = defineStylePack({
      id: "pixel",
      label: "像素",
      design: {
        colors: { bg: "#ffffff", primary: "#ff004d" },
        radius: { md: 0 },
      },
      darkDesign: {
        colors: { bg: "#101010" },
      },
      css: `
        [data-star-surface="pixel"] { color: red; }
        [data-star-surface="pixel"] [data-star-card] { color: blue; }
        [data-star-card][data-star-surface="pixel"] { color: green; }
      `,
    });

    const tokenCss = stylePackTokenCss(themed);
    expect(tokenCss).toContain('[data-star-surface="pixel"][data-star-surface]{');
    expect(tokenCss).toContain("--star-bg:#ffffff");
    expect(tokenCss).toContain("--star-primary:#ff004d");
    expect(tokenCss).toContain("--star-radius-md:0");
    expect(tokenCss).toContain(":where(.dark)");
    expect(tokenCss).toContain("--star-bg:#101010");

    const fullCss = stylePackCss(themed);
    expect(fullCss.indexOf("--star-bg:#ffffff")).toBeLessThan(
      fullCss.indexOf("color: red"),
    );
    expect(fullCss).toContain(
      '@scope ([data-star-surface="pixel"]) to ([data-star-surface], [data-star-surface-boundary])',
    );
    expect(fullCss).toContain(":where(:scope) { color: red; }");
    expect(fullCss).toContain(":where(:scope) [data-star-card] { color: blue; }");
    expect(fullCss).toContain("[data-star-card]:where(:scope) { color: green; }");

    const tokensOnly = defineStylePack({
      id: "tokens-only",
      label: "仅令牌",
      design: { colors: { bg: "#fafafa" } },
    });
    expect(stylePackCss(tokensOnly)).toContain("--star-bg:#fafafa");
  });

  it("tone 声明明暗支持，默认按 darkDesign 推断", () => {
    const lightOnly = defineStylePack({
      id: "light-only",
      label: "亮色",
      design: { colors: { bg: "#ffffff" } },
    });
    expect(lightOnly.tone).toBe("light");

    const both = defineStylePack({
      id: "both-tones",
      label: "双",
      design: { colors: { bg: "#ffffff" } },
      darkDesign: { colors: { bg: "#000000" } },
    });
    expect(both.tone).toBe("both");

    expect(BUILTIN_STYLE_PACKS.find((pack) => pack.id === "tech")?.tone).toBe("dark");
    expect(BUILTIN_STYLE_PACKS.find((pack) => pack.id === "plain")?.tone).toBe("both");
  });

  it("校验并规范化材质替换动画，内置材质按语言选择效果", () => {
    const declared = defineStylePack({
      id: "animated",
      label: "动画",
      css: "a{}",
      transition: {
        effect: "blueprint-warp",
        duration: 320,
        easing: "ease-out",
        css: "@keyframes blueprint-warp { from { opacity: 0; } }",
      },
    });
    expect(declared.transition).toEqual({
      effect: "blueprint-warp",
      duration: 320,
      easing: "ease-out",
      reducedMotion: "fade",
      css: "@keyframes blueprint-warp { from { opacity: 0; } }",
    });
    expect(stylePackCss(declared)).toContain("@keyframes blueprint-warp");
    expect(stylePackCss(declared).trim().endsWith("@keyframes blueprint-warp { from { opacity: 0; } }")).toBe(
      true,
    );

    const defaults = defineStylePack({ id: "defaults", label: "默认", css: "a{}" });
    expect(defaults.transition).toMatchObject({
      effect: "crossfade",
      duration: 260,
    });
    const transitionOnly = defineStylePack({
      id: "transition-only",
      label: "仅转场",
      transition: { effect: "warp", css: "@keyframes warp {}" },
    });
    expect(stylePackCss(transitionOnly)).toContain("@keyframes warp");
    expect(() =>
      defineStylePack({
        id: "too-long",
        label: "过长",
        css: "a{}",
        transition: { duration: 1001 },
      }),
    ).toThrow();
    expect(() =>
      defineStylePack({
        id: "unsafe",
        label: "危险",
        css: "a{}",
        transition: { easing: "linear;}</style>" },
      }),
    ).toThrow();
    expect(() =>
      defineStylePack({
        id: "unsafe-effect",
        label: "危险效果",
        css: "a{}",
        transition: { effect: "scan;}</style>" },
      }),
    ).toThrow();

    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "pixel")?.transition?.effect,
    ).toBe("none");
    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "sketch")?.transition?.effect,
    ).toBe("reveal");
    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "macos")?.transition?.effect,
    ).toBe("crossfade");
    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "liquid-glass")?.transition
        ?.effect,
    ).toBe("liquid");
    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "liquid-glass")?.transition
        ?.css,
    ).toContain("star-surface-liquid-new-fluid");
    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "liquid-glass")?.transition
        ?.css,
    ).not.toContain("translate3d");
    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "tech")?.transition?.effect,
    ).toBe("tech");
    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "tech")?.transition?.css,
    ).toContain("star-tech-surface-new");
    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "tech")?.transition?.css,
    ).toContain("mask-image");
    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "tech")?.transition?.css,
    ).not.toContain("translate3d");
    expect(
      BUILTIN_STYLE_PACKS.find((pack) => pack.id === "sketch")?.transition?.css,
    ).toContain("star-surface-reveal");
    expect(
      BUILTIN_STYLE_PACKS.every((pack) =>
        /^[a-z][a-z0-9-]*$/.test(pack.transition?.effect ?? ""),
      ),
    ).toBe(true);
  });

  it("材质包输出专属图标样式钩子，15 套内置材质均覆盖全部字形", () => {
    const comic = defineStylePack({ id: "comic", label: "漫画", iconStyle: "comic" });
    expect(stylePackIconCss(comic)).toContain('[data-star-icon-style="comic"] svg');
    expect(stylePackCss(comic)).toContain("drop-shadow");
    expect(BUILTIN_STYLE_PACKS).toHaveLength(15);
    expect(BUILTIN_STYLE_PACKS.every((pack) => pack.iconStyle)).toBe(true);
    const iconNames = [...ICON_NAMES].sort();
    for (const pack of BUILTIN_STYLE_PACKS) {
      expect(Object.keys(pack.icons ?? {}).sort(), pack.id).toEqual(iconNames);
    }
    expect(
      new Set(BUILTIN_STYLE_PACKS.map((pack) => JSON.stringify(pack.icons))).size,
    ).toBe(BUILTIN_STYLE_PACKS.length);
  });
});

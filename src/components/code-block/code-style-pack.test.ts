import { describe, expect, it, vi } from "vitest";
import {
  CodeStylePackRegistry,
  codeStylePackCss,
  codeStylePackTokenCss,
  defineCodeStylePack,
} from "./code-style-pack";

const demo = defineCodeStylePack({
  id: "demo",
  label: "演示",
  tone: "light",
  vars: {
    bg: "#fafafa",
    "scrollbar-thumb": "rgb(0 0 0 / 0.3)",
    "radius": "12px",
    "--star-code-font": "monospace",
  },
  css: '[data-star-code-style="demo"] { border-style: dashed; }',
});

describe("代码样式包", () => {
  it("校验 id 与空内容", () => {
    expect(() => defineCodeStylePack({ id: "Bad Id", label: "x", vars: { bg: "#000" } })).toThrow();
    expect(() => defineCodeStylePack({ id: "empty", label: "x" })).toThrow();
  });

  it("把令牌规范化为 --star-code-*，并拼接作者 CSS", () => {
    const tokens = codeStylePackTokenCss(demo);
    expect(tokens).toContain('[data-star-code-style="demo"][data-star-code-style]');
    expect(tokens).toContain("--star-code-bg:#fafafa");
    expect(tokens).toContain("--star-code-scrollbar-thumb:rgb(0 0 0 / 0.3)");
    expect(tokens).toContain("--star-code-radius:12px");
    expect(tokens).toContain("--star-code-font:monospace");

    const full = codeStylePackCss(demo);
    expect(full.indexOf("--star-code-bg")).toBeLessThan(full.indexOf("border-style"));
  });

  it("注册表支持注册、替换、注销与内容去重", () => {
    const registry = new CodeStylePackRegistry([demo]);
    const listener = vi.fn();
    registry.subscribe(listener);

    registry.register({ ...demo, label: "演示改" });
    expect(registry.get("demo")?.label).toBe("演示改");
    expect(listener).toHaveBeenCalledTimes(1);

    registry.replace([{ ...demo, label: "演示改" }]);
    expect(listener).toHaveBeenCalledTimes(1);

    registry.unregister("demo");
    expect(registry.has("demo")).toBe(false);
    expect(listener).toHaveBeenCalledTimes(2);
  });
});

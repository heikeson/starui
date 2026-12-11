import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  STAR_MOTION_KEYS,
  STAR_SHADOW_KEYS,
  designTokenCss,
  designTokenEntries,
  designTokenStyle,
} from "./style-tokens";
import { BUILTIN_STYLE_PACKS } from "./style-packs";

const tokensCss = readFileSync(resolve("src/styles/tokens.css"), "utf8");

describe("设计令牌接口", () => {
  it("圆角数字补 px，零值不补单位", () => {
    const entries = designTokenEntries({ radius: { xs: 0, sm: 4, lg: "1rem" } });
    expect(entries).toEqual(
      expect.arrayContaining([
        ["--star-radius-xs", "0"],
        ["--star-radius-sm", "4px"],
        ["--star-radius-lg", "1rem"],
      ]),
    );
  });

  it("动效 duration 数字补 ms，曲线保持字符串", () => {
    const css = designTokenCss({
      motion: { duration: 200, "duration-fast": 0, ease: "ease-in-out" },
    });
    expect(css).toContain("--star-duration:200ms;");
    expect(css).toContain("--star-duration-fast:0;");
    expect(css).toContain("--star-ease:ease-in-out;");
  });

  it("vars 支持三种写法并规范化到 --star-*", () => {
    const css = designTokenCss({
      vars: {
        "radius-md": 12,
        "star-content-width": "80rem",
        "--star-shell-header": "3.5rem",
      },
    });
    expect(css).toContain("--star-radius-md:12;");
    expect(css).toContain("--star-content-width:80rem;");
    expect(css).toContain("--star-shell-header:3.5rem;");
  });

  it("颜色可合并进 design，省略空值", () => {
    const css = designTokenCss({
      colors: { primary: "#123456", bg: "" },
      fonts: { sans: "" },
    });
    expect(css).toContain("--star-primary:#123456;");
    expect(css).not.toContain("--star-bg:");
    expect(css).not.toContain("--star-font-sans:");
  });

  it("designTokenStyle 返回可直接展开的 CSSProperties", () => {
    const style = designTokenStyle({ radius: { md: 8 } });
    expect(style).toMatchObject({ "--star-radius-md": "8px" });
  });

  it("阴影令牌包含 raise 一档", () => {
    expect(STAR_SHADOW_KEYS).toContain("raise");
  });

  it("shadows.raise 能展开成 --star-shadow-raise", () => {
    const css = designTokenCss({ shadows: { raise: "0 1px 2px rgb(0 0 0 / 0.1)" } });
    expect(css).toContain("--star-shadow-raise:0 1px 2px rgb(0 0 0 / 0.1);");
  });

  it("循环周期令牌也按时长补 ms", () => {
    const css = designTokenCss({
      motion: { "spin-duration": 1200, "breathe-duration": 6000 },
    });
    expect(css).toContain("--star-spin-duration:1200ms;");
    expect(css).toContain("--star-breathe-duration:6000ms;");
  });

  it("ease 系列不补 ms", () => {
    const css = designTokenCss({ motion: { ease: "ease-in-out", "ease-out": "linear" } });
    expect(css).toContain("--star-ease:ease-in-out;");
    expect(css).toContain("--star-ease-out:linear;");
    expect(css).not.toContain("--star-ease:ms");
  });

  it("循环周期令牌进入可覆盖清单", () => {
    expect(STAR_MOTION_KEYS).toContain("spin-duration");
    expect(STAR_MOTION_KEYS).toContain("breathe-duration");
  });
});

describe("状态子令牌成套", () => {
  const STATUS = ["success", "warning", "info"] as const;
  const SUFFIX = ["hover", "fg", "ring"] as const;

  function expectComplete(
    colors: Record<string, string | undefined> | undefined,
    packId: string,
    side: string,
  ) {
    for (const status of STATUS) {
      if (!colors?.[status]) continue;
      for (const suffix of SUFFIX) {
        expect(
          colors[`${status}-${suffix}`],
          `${packId} ${side} 覆盖了 ${status} 但缺少 ${status}-${suffix}`,
        ).toBeTruthy();
      }
    }
  }

  it("覆盖状态基色的包必须同时给出 hover / fg / ring", () => {
    for (const pack of BUILTIN_STYLE_PACKS) {
      expectComplete(pack.design?.colors, pack.id, "亮色");
      expectComplete(pack.darkDesign?.colors, pack.id, "暗色");
    }
  });
});

describe("阴影令牌在样式包之间的一致性", () => {
  it("tokens.css 亮暗两套都定义了 raise / card / pop", () => {
    for (const key of ["raise", "card", "pop"]) {
      const hits = tokensCss.match(new RegExp(`--star-shadow-${key}:`, "g")) ?? [];
      // 亮色一份、暗色一份
      expect(hits.length, `--star-shadow-${key}`).toBeGreaterThanOrEqual(2);
    }
  });

  it("每个内置样式包都覆盖 raise，避免退回默认的柔和阴影", () => {
    for (const pack of BUILTIN_STYLE_PACKS) {
      const light = pack.design?.shadows?.raise;
      const dark = pack.darkDesign?.shadows?.raise;
      // 有 darkDesign 的包两侧都要给；否则亮色给了就够（暗色沿用亮色）
      expect(light ?? dark, `${pack.id} 缺少 shadows.raise`).toBeTruthy();
      if (pack.darkDesign) {
        expect(dark, `${pack.id} 的暗色缺少 shadows.raise`).toBeTruthy();
      }
    }
  });

  it("raise 的扩散不为负，保证小元素上仍能画出来", () => {
    // card / pop 用 -14px / -18px 负扩散，在 20px 的开关滑块上算出来是空的；
    // raise 是给小元素的，扩散必须 >= 0。
    for (const pack of BUILTIN_STYLE_PACKS) {
      const value = pack.design?.shadows?.raise;
      if (!value || value === "none") continue;
      const spreadMatches = value.match(/-?\d+(?:\.\d+)?px(?=\s*(?:,|$))/g) ?? [];
      // 每条阴影的最后一个长度是扩散；没有扩散时该阴影只有 2~3 个长度
      for (const shadow of value.split(/,(?![^(]*\))/)) {
        const lengths = shadow.match(/-?\d+(?:\.\d+)?px/g) ?? [];
        if (lengths.length < 4) continue; // 无扩散
        const spread = lengths[3];
        expect(
          Number.parseFloat(spread),
          `${pack.id} 的 raise 扩散为 ${spread}，小元素上会消失`,
        ).toBeGreaterThanOrEqual(0);
      }
      void spreadMatches;
    }
  });
});

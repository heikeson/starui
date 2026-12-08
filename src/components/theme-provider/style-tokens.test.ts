import { describe, expect, it } from "vitest";
import {
  designTokenCss,
  designTokenEntries,
  designTokenStyle,
} from "./style-tokens";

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
});

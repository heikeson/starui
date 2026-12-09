import { describe, expect, it } from "vitest";
import { escapeStyleContent, isSafeCssKey, isSafeCssValue } from "./css-text";

describe("注入样式文本的安全处理", () => {
  it("转义会提前闭合 style 标签的序列，大小写都覆盖", () => {
    expect(escapeStyleContent("a{color:red}</style><img src=x>")).toBe(
      "a{color:red}<\\/style><img src=x>",
    );
    // 匹配不区分大小写，替换结果统一成小写的 `<\/style`
    expect(escapeStyleContent("</STYLE>")).toBe("<\\/style>");
  });

  it("安全的声明值原样通过：颜色函数、多重阴影、字体栈都能写", () => {
    const values = [
      "#123456",
      "color-mix(in oklab, var(--star-primary) 14%, var(--star-surface))",
      "0 1px 2px rgb(0 0 0 / 0.04), inset 0 1px 0 rgb(255 255 255 / 0.06)",
      '"Segoe Print", "Comic Sans MS", cursive',
      "cubic-bezier(0.16, 1, 0.3, 1)",
    ];
    for (const value of values) expect(isSafeCssValue(value), value).toBe(true);
  });

  it("能跳出声明或标签的值被拒绝", () => {
    expect(isSafeCssValue("red;background:url(//evil)")).toBe(false);
    expect(isSafeCssValue("red}body{background:url(//evil)")).toBe(false);
    expect(isSafeCssValue("</style>")).toBe(false);
    expect(isSafeCssValue("a>b")).toBe(false);
  });

  it("令牌名只接受字母、数字、下划线与连字符", () => {
    expect(isSafeCssKey("primary-fg")).toBe(true);
    expect(isSafeCssKey("card_pad")).toBe(true);
    expect(isSafeCssKey("primary;color")).toBe(false);
    expect(isSafeCssKey("a b")).toBe(false);
  });
});

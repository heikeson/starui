import { describe, expect, it } from "vitest";
import { toVarName } from "./css-var";

describe("toVarName", () => {
  it("主题令牌：裸键、star 短写、已是变量名都落到 --star-*", () => {
    expect(toVarName("radius-md")).toBe("--star-radius-md");
    expect(toVarName("star-radius-md")).toBe("--star-radius-md");
    expect(toVarName("--star-radius-md")).toBe("--star-radius-md");
  });

  it("已带 -- 的自定义变量原样返回，不硬加前缀", () => {
    expect(toVarName("--custom-thing")).toBe("--custom-thing");
    expect(toVarName("--custom-thing", { prefix: "star-code", alias: "code" })).toBe(
      "--custom-thing",
    );
  });

  it("代码样式包：裸键与 code 短写都补成 --star-code-*，star 短写仍指 star 家族", () => {
    const options = { prefix: "star-code", alias: "code" } as const;

    expect(toVarName("bg", options)).toBe("--star-code-bg");
    expect(toVarName("code-bg", options)).toBe("--star-code-bg");
    expect(toVarName("--star-code-bg", options)).toBe("--star-code-bg");
    expect(toVarName("star-fg", options)).toBe("--star-fg");
  });

  it("去掉首尾空白", () => {
    expect(toVarName("  line-height  ")).toBe("--star-line-height");
  });
});

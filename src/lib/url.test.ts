import { describe, expect, it } from "vitest";
import { isSafeHref } from "./url";
import * as lib from "./index";

describe("isSafeHref", () => {
  it("放行常见安全协议与相对路径", () => {
    const safe = [
      "https://example.com/a",
      "http://example.com",
      "mailto:hi@example.com",
      "tel:+8610000000",
      "/docs",
      "#anchor",
      "./page",
      "../up",
      "about",
      "docs/page?x=1",
    ];
    for (const href of safe) expect(isSafeHref(href), href).toBe(true);
  });

  it("拒绝可执行协议与空值", () => {
    const unsafe = [
      "javascript:alert(1)",
      " JavaScript:alert(1)",
      "data:text/html,<script>",
      "vbscript:msgbox",
      "",
      "   ",
      undefined,
    ];
    for (const href of unsafe) expect(isSafeHref(href), String(href)).toBe(false);
  });

  it("从公开入口可以拿到同一个实现", () => {
    // 文档让使用方复用该函数，因此它必须出现在 `@heikeson/starui` 的导出里
    expect(lib.isSafeHref).toBe(isSafeHref);
  });
});
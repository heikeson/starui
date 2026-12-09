import { describe, expect, it } from "vitest";
import { isSafeHref } from "./url";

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
});
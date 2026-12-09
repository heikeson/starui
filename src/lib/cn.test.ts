import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("同族类名后者覆盖前者", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
    expect(cn("text-[var(--star-fg-2)]", "text-[var(--star-fg-3)]")).toBe(
      "text-[var(--star-fg-3)]",
    );
  });

  it("字号令牌与文字颜色分属不同族，合并后都保留", () => {
    expect(cn("text-star-xs", "text-[var(--star-fg-2)]")).toBe(
      "text-star-xs text-[var(--star-fg-2)]",
    );
    expect(cn("text-[var(--star-fg-2)]", "text-star-2xs")).toBe(
      "text-[var(--star-fg-2)] text-star-2xs",
    );
  });

  it("字号令牌与任意字号值互相覆盖", () => {
    expect(cn("text-star-xs", "text-sm")).toBe("text-sm");
    expect(cn("text-sm", "text-star-base")).toBe("text-star-base");
  });

  it("text-star-* 颜色键仍按颜色族处理", () => {
    expect(cn("text-star-primary", "text-star-fg-2")).toBe("text-star-fg-2");
  });

  it("条件值里的空值与 false 被忽略", () => {
    const disabled: boolean = false;
    expect(cn("p-2", disabled && "p-4", undefined, null)).toBe("p-2");
  });
});

import { describe, expect, it } from "vitest";
import { pad } from "./pad";

describe("pad", () => {
  it("默认补到两位", () => {
    expect(pad(3)).toBe("03");
    expect(pad(12)).toBe("12");
    expect(pad("7")).toBe("07");
  });

  it("宽度可调，已是更宽的值不截断", () => {
    expect(pad(5, 3)).toBe("005");
    expect(pad(123, 2)).toBe("123");
  });
});

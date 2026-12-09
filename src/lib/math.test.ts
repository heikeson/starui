import { describe, expect, it } from "vitest";
import { clamp } from "./math";

describe("clamp", () => {
  it("区间内原样返回，越界时夹到边界", () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-3, 0, 10)).toBe(0);
    expect(clamp(42, 0, 10)).toBe(10);
  });

  it("与内联 Math.min(Math.max(…)) 逐值一致，包括 min 大于 max 的退化区间", () => {
    const samples: Array<[number, number, number]> = [
      [5, 10, 1],
      [0, 0, 0],
      [-1, -10, -2],
      [3.5, 0, 3.4],
    ];
    for (const [value, min, max] of samples) {
      expect(clamp(value, min, max)).toBe(Math.min(Math.max(value, min), max));
    }
  });
});

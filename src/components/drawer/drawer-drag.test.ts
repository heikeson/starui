import { describe, expect, it } from "vitest";
import { dragDelta, dragTransform, shouldCloseOnDrag } from "./drawer-drag";

describe("drawer-drag", () => {
  it("位移按关闭方向计为正", () => {
    const from = { x: 100, y: 100 };

    expect(dragDelta("bottom", from, { x: 100, y: 180 })).toBe(80);
    expect(dragDelta("top", from, { x: 100, y: 20 })).toBe(80);
    expect(dragDelta("left", from, { x: 20, y: 100 })).toBe(80);
    expect(dragDelta("right", from, { x: 180, y: 100 })).toBe(80);
  });

  it("transform 与方向一致，且不出现反向位移", () => {
    expect(dragTransform("bottom", 60)).toBe("translateY(60px)");
    expect(dragTransform("top", 60)).toBe("translateY(-60px)");
    expect(dragTransform("left", 60)).toBe("translateX(-60px)");
    expect(dragTransform("right", 60)).toBe("translateX(60px)");
    expect(dragTransform("bottom", -40)).toBe("translateY(0px)");
  });

  it("过阈值或甩动才关闭", () => {
    expect(shouldCloseOnDrag(120, 0)).toBe(true);
    expect(shouldCloseOnDrag(30, 0.8)).toBe(true);
    expect(shouldCloseOnDrag(30, 0.2)).toBe(false);
    expect(shouldCloseOnDrag(10, 0.9)).toBe(false);
  });
});

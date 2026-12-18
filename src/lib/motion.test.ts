import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { DURATION, EASE_IN_FAST, EXIT_MARGIN, timed } from "./motion";

const tokens = readFileSync(resolve("src/styles/tokens.css"), "utf8");
const overlays = readFileSync(resolve("src/styles/base/overlays.css"), "utf8");

function cssDuration(name: string): number {
  const match = new RegExp(`${name}:\\s*(\\d+)ms`).exec(tokens);
  expect(match, `${name} 缺少声明`).not.toBeNull();
  return Number(match?.[1]);
}

describe("动效时长", () => {
  it("TS 常量与 tokens.css 的时长令牌一一对应", () => {
    expect(cssDuration("--star-duration-instant")).toBe(DURATION.instant);
    expect(cssDuration("--star-duration-fast")).toBe(DURATION.fast);
    expect(cssDuration("--star-duration")).toBe(DURATION.base);
    expect(cssDuration("--star-duration-slow")).toBe(DURATION.slow);
  });

  it("退场曲线用的就是 instant", () => {
    expect(EASE_IN_FAST.duration).toBe(DURATION.instant / 1000);
  });

  it("CSS 退场动画取的就是 JS 等待的那一档", () => {
    expect(overlays).toMatch(/star-dialog-out var\(--star-duration-fast\)/);
    expect(overlays).toMatch(/star-drawer-out-bottom var\(--star-duration-instant\)/);
  });

  it("退场定时器从 DURATION 派生，不再写裸数字", () => {
    for (const file of ["dialog/dialog.tsx", "drawer/drawer.tsx", "table/table-parts.tsx"]) {
      const source = readFileSync(resolve("src/components", file), "utf8");
      expect(source, file).toContain("DURATION.");
    }
    expect(EXIT_MARGIN).toBeGreaterThan(0);
  });
});

describe("timed", () => {
  it("把毫秒换算成 motion 需要的秒", () => {
    expect(timed(500).duration).toBe(0.5);
    expect(timed(180).duration).toBe(0.18);
  });

  it("不产生弹簧参数：弹簧会静默忽略 duration", () => {
    const transition = timed(320);
    expect(transition).not.toHaveProperty("type");
    expect(transition).not.toHaveProperty("stiffness");
    expect(transition).not.toHaveProperty("damping");
    expect(typeof transition.duration).toBe("number");
  });

  it("退场用加速曲线，进场用减速曲线", () => {
    expect(timed(200, true).ease).not.toEqual(timed(200, false).ease);
  });

  it("负数时长被夹到 0", () => {
    expect(timed(-50).duration).toBe(0);
  });
});

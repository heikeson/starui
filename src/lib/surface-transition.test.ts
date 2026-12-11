import { afterEach, describe, expect, it, vi } from "vitest";
import { transitionSurface } from "./surface-transition";
import { revealTheme } from "./reveal";
import { resetViewTransition } from "./view-transition";

/** 记录调用参数的 startViewTransition 替身 */
function stubViewTransition() {
  const calls: Array<() => void> = [];
  let resolveFinished: (() => void) | null = null;
  const finished = new Promise<void>((resolve) => {
    resolveFinished = resolve;
  });
  const stub = vi.fn((callback: () => void) => {
    calls.push(callback);
    return { finished };
  });
  Object.defineProperty(document, "startViewTransition", {
    value: stub,
    configurable: true,
    writable: true,
  });
  return { stub, calls, finish: () => resolveFinished?.() };
}

/** 清掉根节点上由材质替换写入的属性与变量 */
function clearRoot() {
  const root = document.documentElement;
  for (const name of [
    "data-star-surface-transition",
    "data-star-surface-from",
    "data-star-surface-to",
    "data-star-surface-effect",
    "data-star-surface-reduced",
  ]) {
    root.removeAttribute(name);
  }
  for (const name of [
    "--star-surface-transition-duration",
    "--star-surface-transition-easing",
  ]) {
    root.style.removeProperty(name);
  }
  Reflect.deleteProperty(document, "startViewTransition");
}

afterEach(() => {
  clearRoot();
  resetViewTransition();
  vi.unstubAllGlobals();
});

describe("transitionSurface", () => {
  it("不支持 View Transitions 时直接执行 apply", () => {
    const apply = vi.fn();
    transitionSurface({ apply, from: "plain", to: "sketch" });
    expect(apply).toHaveBeenCalledTimes(1);
    expect(
      document.documentElement.hasAttribute("data-star-surface-transition"),
    ).toBe(false);
  });

  it("在回调里同步执行 apply，并输出材质包可用钩子", () => {
    const { stub, calls } = stubViewTransition();
    const apply = vi.fn();
    transitionSurface({
      apply,
      from: "plain",
      to: "blueprint",
      transition: { effect: "blueprint-warp", duration: 760, easing: "linear" },
    });

    expect(stub).toHaveBeenCalledTimes(1);
    expect(apply).not.toHaveBeenCalled();
    const root = document.documentElement;
    expect(root.getAttribute("data-star-surface-from")).toBe("plain");
    expect(root.getAttribute("data-star-surface-to")).toBe("blueprint");
    expect(root.getAttribute("data-star-surface-effect")).toBe("blueprint-warp");
    expect(root.style.getPropertyValue("--star-surface-transition-duration")).toBe(
      "760ms",
    );
    expect(root.style.getPropertyValue("--star-surface-transition-easing")).toBe(
      "linear",
    );

    calls[0]();
    expect(apply).toHaveBeenCalledTimes(1);
  });

  it("过渡结束后清理属性与变量", async () => {
    const { finish } = stubViewTransition();
    transitionSurface({
      apply: () => {},
      from: "plain",
      to: "tech",
    });
    finish();
    await Promise.resolve();
    await Promise.resolve();
    expect(
      document.documentElement.hasAttribute("data-star-surface-transition"),
    ).toBe(false);
    expect(
      document.documentElement.style.getPropertyValue(
        "--star-surface-transition-duration",
      ),
    ).toBe("");
  });

  it("effect=none 时不启动 View Transition", () => {
    const { stub } = stubViewTransition();
    const apply = vi.fn();
    transitionSurface({
      apply,
      from: "plain",
      to: "pixel",
      transition: { effect: "none" },
    });
    expect(stub).not.toHaveBeenCalled();
    expect(apply).toHaveBeenCalledTimes(1);
  });

  it("后发材质替换会清理仍在进行的主题揭幕钩子", () => {
    stubViewTransition();
    revealTheme({ apply: () => {}, origin: { x: 20, y: 20 } });
    expect(
      document.documentElement.hasAttribute("data-star-theme-reveal"),
    ).toBe(true);

    transitionSurface({ apply: () => {}, from: "plain", to: "sketch" });
    expect(
      document.documentElement.hasAttribute("data-star-theme-reveal"),
    ).toBe(false);
    expect(
      document.documentElement.hasAttribute("data-star-surface-transition"),
    ).toBe(true);
  });
});

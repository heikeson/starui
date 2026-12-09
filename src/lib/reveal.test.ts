import { afterEach, describe, expect, it, vi } from "vitest";
import { revealOriginOf, revealTheme } from "./reveal";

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

/** 清掉根节点上由揭幕写入的变量与属性 */
function clearRoot() {
  const root = document.documentElement;
  for (const name of ["--star-theme-x", "--star-theme-y", "--star-theme-radius"]) {
    root.style.removeProperty(name);
  }
  root.removeAttribute("data-star-theme-reveal");
  Reflect.deleteProperty(document, "startViewTransition");
}

afterEach(() => {
  clearRoot();
  vi.unstubAllGlobals();
});

describe("revealTheme", () => {
  it("浏览器不支持 View Transitions 时直接执行 apply", () => {
    const apply = vi.fn();
    revealTheme({ apply, origin: { x: 10, y: 10 } });
    expect(apply).toHaveBeenCalledTimes(1);
    expect(document.documentElement.hasAttribute("data-star-theme-reveal")).toBe(false);
  });

  it("支持时把 apply 包进 startViewTransition", () => {
    const { stub, calls } = stubViewTransition();
    const apply = vi.fn();
    revealTheme({ apply, origin: { x: 100, y: 100 } });
    expect(stub).toHaveBeenCalledTimes(1);
    expect(calls).toHaveLength(1);
    // apply 在被包裹的回调里执行，此时才写 DOM
    expect(apply).not.toHaveBeenCalled();
    calls[0]();
    expect(apply).toHaveBeenCalledTimes(1);
  });

  it("写入原点与能盖住视口的半径", () => {
    stubViewTransition();
    revealTheme({ apply: () => {}, origin: { x: 120, y: 80 } });
    const root = document.documentElement;
    expect(root.style.getPropertyValue("--star-theme-x")).toBe("120px");
    expect(root.style.getPropertyValue("--star-theme-y")).toBe("80px");
    const radius = parseFloat(root.style.getPropertyValue("--star-theme-radius"));
    // 半径必须大到能覆盖最远角，否则圆铺不满
    const farthest = Math.hypot(
      Math.max(120, window.innerWidth - 120),
      Math.max(80, window.innerHeight - 80),
    );
    expect(radius).toBeGreaterThanOrEqual(farthest);
  });

  it("原点越界时夹到视口内", () => {
    stubViewTransition();
    revealTheme({ apply: () => {}, origin: { x: -500, y: 99999 } });
    const root = document.documentElement;
    expect(root.style.getPropertyValue("--star-theme-x")).toBe("0px");
    expect(root.style.getPropertyValue("--star-theme-y")).toBe(`${window.innerHeight}px`);
  });

  it("过渡期间挂上作用域开关属性", () => {
    stubViewTransition();
    revealTheme({ apply: () => {}, origin: { x: 10, y: 10 } });
    expect(document.documentElement.hasAttribute("data-star-theme-reveal")).toBe(true);
  });

  it("过渡结束后清掉变量与属性，不留全局副作用", async () => {
    const { finish } = stubViewTransition();
    revealTheme({ apply: () => {}, origin: { x: 10, y: 10 } });
    finish();
    await Promise.resolve();
    await Promise.resolve();
    const root = document.documentElement;
    expect(root.hasAttribute("data-star-theme-reveal")).toBe(false);
    expect(root.style.getPropertyValue("--star-theme-x")).toBe("");
    expect(root.style.getPropertyValue("--star-theme-radius")).toBe("");
  });

  it("过渡被拒绝时同样清掉副作用", async () => {
    const stub = vi.fn(() => ({ finished: Promise.reject(new Error("skip")) }));
    Object.defineProperty(document, "startViewTransition", {
      value: stub,
      configurable: true,
      writable: true,
    });
    revealTheme({ apply: () => {}, origin: { x: 10, y: 10 } });
    await Promise.resolve();
    await Promise.resolve();
    expect(document.documentElement.hasAttribute("data-star-theme-reveal")).toBe(false);
  });
});

describe("revealOriginOf", () => {
  /** 造一个位置固定的事件对象 */
  function eventWith(init: { clientX?: number; clientY?: number; detail?: number }) {
    const currentTarget = document.createElement("button");
    currentTarget.getBoundingClientRect = () =>
      ({ left: 100, top: 50, width: 40, height: 20 }) as DOMRect;
    return { currentTarget, ...init };
  }

  it("鼠标点击取指针坐标", () => {
    const origin = revealOriginOf(eventWith({ clientX: 300, clientY: 200, detail: 1 }));
    expect(origin).toEqual({ x: 300, y: 200 });
  });

  it("键盘触发（detail=0）退化为控件中心", () => {
    const origin = revealOriginOf(eventWith({ clientX: 0, clientY: 0, detail: 0 }));
    expect(origin).toEqual({ x: 120, y: 60 });
  });

  it("坐标是 0 时同样退化为控件中心", () => {
    const origin = revealOriginOf(eventWith({ clientX: 0, clientY: 0, detail: 1 }));
    expect(origin).toEqual({ x: 120, y: 60 });
  });
});

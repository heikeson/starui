import { afterEach, describe, expect, it } from "vitest";
import { attachVerticalWheelChain } from "./scroll";

function setScrollMetrics(
  element: HTMLElement,
  metrics: { clientHeight: number; scrollHeight: number; scrollTop?: number },
) {
  let scrollTop = metrics.scrollTop ?? 0;
  Object.defineProperties(element, {
    clientHeight: { configurable: true, value: metrics.clientHeight },
    scrollHeight: { configurable: true, value: metrics.scrollHeight },
    scrollTop: {
      configurable: true,
      get: () => scrollTop,
      set: (value: number) => {
        scrollTop = value;
      },
    },
  });
}

afterEach(() => {
  document.body.replaceChildren();
});

describe("attachVerticalWheelChain", () => {
  it("内层纵向无处可滚时把增量交给最近的可滚动祖先", () => {
    const outer = document.createElement("div");
    const inner = document.createElement("div");
    outer.style.overflowY = "auto";
    inner.style.overflowY = "auto";
    outer.append(inner);
    document.body.append(outer);

    setScrollMetrics(inner, { clientHeight: 80, scrollHeight: 80 });
    setScrollMetrics(outer, { clientHeight: 100, scrollHeight: 400 });
    const cleanup = attachVerticalWheelChain(inner);
    const event = new WheelEvent("wheel", { deltaY: 120, bubbles: true, cancelable: true });

    inner.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(outer.scrollTop).toBe(120);
    cleanup();
  });

  it("内层仍可纵向滚动时不拦截原生滚动", () => {
    const outer = document.createElement("div");
    const inner = document.createElement("div");
    outer.style.overflowY = "auto";
    inner.style.overflowY = "auto";
    outer.append(inner);
    document.body.append(outer);

    setScrollMetrics(inner, { clientHeight: 80, scrollHeight: 240 });
    setScrollMetrics(outer, { clientHeight: 100, scrollHeight: 400 });
    const cleanup = attachVerticalWheelChain(inner);
    const event = new WheelEvent("wheel", { deltaY: 120, bubbles: true, cancelable: true });

    inner.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
    expect(outer.scrollTop).toBe(0);
    cleanup();
  });

  it("祖先声明 overscroll contain 时不继续穿透", () => {
    const outer = document.createElement("div");
    const inner = document.createElement("div");
    outer.style.overflowY = "auto";
    outer.style.overscrollBehaviorY = "contain";
    inner.style.overflowY = "auto";
    outer.append(inner);
    document.body.append(outer);

    setScrollMetrics(inner, { clientHeight: 80, scrollHeight: 80 });
    setScrollMetrics(outer, { clientHeight: 100, scrollHeight: 400, scrollTop: 300 });
    const cleanup = attachVerticalWheelChain(inner);
    const event = new WheelEvent("wheel", { deltaY: 120, bubbles: true, cancelable: true });

    inner.dispatchEvent(event);

    expect(outer.scrollTop).toBe(300);
    expect(event.defaultPrevented).toBe(false);
    cleanup();
  });
});

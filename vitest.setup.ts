import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

/**
 * jsdom 的 requestAnimationFrame 在测试里不一定推进，rAF 驱动的动效组件会停在第 0 帧。
 * 统一换成 16ms 定时器，保证「帧」在假时间与真时间下都可确定地跑起来。
 */
const rafTimeout = globalThis.setTimeout;
const rafClearTimeout = globalThis.clearTimeout;

window.requestAnimationFrame = ((callback: FrameRequestCallback) =>
  rafTimeout(() => {
    // 测试环境可能已经拆除，迟到的帧直接丢弃，避免 motion 的清理钩子访问 window
    if (typeof window === "undefined") return;
    callback(performance.now());
  }, 16) as unknown as number) as typeof window.requestAnimationFrame;
window.cancelAnimationFrame = ((handle: number) =>
  rafClearTimeout(handle)) as typeof window.cancelAnimationFrame;

/**
 * 未开启 globals 时 RTL 不会自动注册清理，需手动 unmount，
 * 否则同一文件里多个用例会互相看到对方渲染的节点。
 */
afterEach(() => {
  cleanup();
});

/**
 * jsdom 不实现 matchMedia，组件里用它判断「减弱动效」偏好，这里补一个默认不匹配的桩。
 */
if (typeof window !== "undefined" && typeof window.matchMedia !== "function") {
  window.matchMedia = (query: string): MediaQueryList => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}

/**
 * motion 的布局动画（layoutId）会用到 ResizeObserver，jsdom 没有实现，补一个空桩。
 * 注意不要给 IntersectionObserver 补桩：useInView 靠「环境不支持」判断为可见。
 */
if (typeof window !== "undefined" && typeof ResizeObserver !== "function") {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver;
}

/**
 * jsdom 不实现 HTMLDialogElement 的 showModal / close，
 * 组件里用原生 <dialog>，这里补最小可用实现，避免测试环境报错。
 */
if (typeof HTMLDialogElement !== "undefined") {
  if (!HTMLDialogElement.prototype.showModal) {
    HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
      this.open = true;
    };
  }
  if (!HTMLDialogElement.prototype.close) {
    HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
      this.open = false;
      this.dispatchEvent(new Event("close"));
    };
  }
}

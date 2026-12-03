import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

/**
 * 未开启 globals 时 RTL 不会自动注册清理，需手动 unmount，
 * 否则同一文件里多个用例会互相看到对方渲染的节点。
 */
afterEach(() => {
  cleanup();
});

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

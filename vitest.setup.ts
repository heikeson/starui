import "@testing-library/jest-dom/vitest";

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

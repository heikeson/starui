import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { useBodyScrollLock } from "./use-body-scroll-lock";

/** 用一个受控组件把 hook 挂到测试里 */
function Lock({ active }: { active: boolean }) {
  useBodyScrollLock(active);
  return null;
}

/** 复位 body，避免用例之间互相影响 */
function reset() {
  document.body.style.overflow = "";
}

describe("useBodyScrollLock", () => {
  it("active 为真时锁滚动，为假时释放", () => {
    reset();
    const { rerender } = render(<Lock active />);
    expect(document.body.style.overflow).toBe("hidden");

    rerender(<Lock active={false} />);
    expect(document.body.style.overflow).toBe("");
  });

  it("原本有内联 overflow 时还原成原值", () => {
    document.body.style.overflow = "scroll";
    const { unmount } = render(<Lock active />);
    expect(document.body.style.overflow).toBe("hidden");

    unmount();
    expect(document.body.style.overflow).toBe("scroll");
    reset();
  });

  it("原本没有内联样式时还原成空串，不留下 hidden", () => {
    reset();
    const { unmount } = render(<Lock active />);
    unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("两个浮层同时打开，关掉一个不会解锁", () => {
    reset();
    const first = render(<Lock active />);
    const second = render(<Lock active />);
    expect(document.body.style.overflow).toBe("hidden");

    // 先关掉第一个：第二个还开着，页面必须保持锁定
    first.unmount();
    expect(document.body.style.overflow).toBe("hidden");

    // 再关掉第二个才解锁
    second.unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("两个浮层同时打开，后关的那个不会把页面永久锁死", () => {
    // 这条是本 hook 存在的理由：直接写 body.style.overflow 的实现在这里会失败，
    // 因为第二个浮层记下的「原值」是第一个写入的 hidden。
    reset();
    const first = render(<Lock active />);
    const second = render(<Lock active />);

    second.unmount();
    expect(document.body.style.overflow).toBe("hidden");
    first.unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("active 反复切换不会把计数减成负数", () => {
    reset();
    const { rerender, unmount } = render(<Lock active />);
    rerender(<Lock active={false} />);
    rerender(<Lock active={false} />);
    expect(document.body.style.overflow).toBe("");

    // 再开一次仍然正常上锁
    rerender(<Lock active />);
    expect(document.body.style.overflow).toBe("hidden");
    unmount();
    expect(document.body.style.overflow).toBe("");
  });
});

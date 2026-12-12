import { afterEach, describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { useRef } from "react";
import { useVisualViewportFit } from "./use-visual-viewport-fit";

/** jsdom 没有 visualViewport，用最小实现模拟（事件注册 + 高度 / 偏移） */
type FakeViewport = {
  height: number;
  offsetTop: number;
  listeners: Map<string, Set<() => void>>;
  addEventListener(type: string, listener: () => void): void;
  removeEventListener(type: string, listener: () => void): void;
  dispatch(type: string): void;
};

/** 安装 / 卸载模拟的 visualViewport 与 innerHeight */
function installVisualViewport(height: number, offsetTop: number) {
  const viewport: FakeViewport = {
    height,
    offsetTop,
    listeners: new Map(),
    addEventListener(type, listener) {
      const set = this.listeners.get(type) ?? new Set();
      set.add(listener);
      this.listeners.set(type, set);
    },
    removeEventListener(type, listener) {
      this.listeners.get(type)?.delete(listener);
    },
    dispatch(type) {
      this.listeners.get(type)?.forEach((listener) => listener());
    },
  };
  Object.defineProperty(window, "visualViewport", {
    configurable: true,
    value: viewport,
  });
  Object.defineProperty(window, "innerHeight", {
    configurable: true,
    value: 800,
  });
  return viewport;
}

/** 还原 jsdom 默认（删掉注入的属性），避免影响其他用例 */
function restore() {
  delete (window as unknown as Record<string, unknown>).visualViewport;
  delete (window as unknown as Record<string, unknown>).innerHeight;
}

/** 把 hook 挂到带 ref 的 div 上，暴露元素供断言 */
function Fit({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useVisualViewportFit(ref, active);
  return <div ref={ref} data-testid="target" />;
}

afterEach(restore);

describe("useVisualViewportFit", () => {
  it("无 visualViewport（桌面 / jsdom 默认）时不写任何变量", () => {
    const { getByTestId } = render(<Fit active />);
    const el = getByTestId("target");
    expect(el.style.getPropertyValue("--star-vvh")).toBe("");
    expect(el.style.getPropertyValue("--star-vvt")).toBe("");
  });

  it("键盘弹出（可视区小于布局视口）时写入高度与上偏移", () => {
    installVisualViewport(400, 0);
    const { getByTestId } = render(<Fit active />);
    const el = getByTestId("target");
    expect(el.style.getPropertyValue("--star-vvh")).toBe("400px");
    expect(el.style.getPropertyValue("--star-vvt")).toBe("0px");
  });

  it("可视区带滚动偏移时 --star-vvt 跟随 offsetTop", () => {
    installVisualViewport(400, 56);
    const { getByTestId } = render(<Fit active />);
    expect(getByTestId("target").style.getPropertyValue("--star-vvt")).toBe("56px");
  });

  it("resize 事件后变量跟随新高度", () => {
    const viewport = installVisualViewport(400, 0);
    const { getByTestId } = render(<Fit active />);
    const el = getByTestId("target");
    viewport.height = 360;
    viewport.dispatch("resize");
    expect(el.style.getPropertyValue("--star-vvh")).toBe("360px");
  });

  it("键盘收起（可视区盖满布局视口）时移除变量，回退值生效", () => {
    const viewport = installVisualViewport(800, 0);
    const { getByTestId } = render(<Fit active />);
    expect(getByTestId("target").style.getPropertyValue("--star-vvh")).toBe("");
    viewport.height = 400;
    viewport.dispatch("resize");
    expect(getByTestId("target").style.getPropertyValue("--star-vvh")).toBe("400px");
    viewport.height = 800;
    viewport.dispatch("resize");
    expect(getByTestId("target").style.getPropertyValue("--star-vvh")).toBe("");
  });

  it("active 转假或卸载时清理变量并解除监听", () => {
    const viewport = installVisualViewport(400, 0);
    const { getByTestId, rerender, unmount } = render(<Fit active />);
    const el = getByTestId("target");
    expect(el.style.getPropertyValue("--star-vvh")).toBe("400px");

    rerender(<Fit active={false} />);
    expect(el.style.getPropertyValue("--star-vvh")).toBe("");
    expect(viewport.listeners.get("resize")?.size ?? 0).toBe(0);

    rerender(<Fit active />);
    expect(el.style.getPropertyValue("--star-vvh")).toBe("400px");
    unmount();
    expect(el.style.getPropertyValue("--star-vvh")).toBe("");
    expect(viewport.listeners.get("resize")?.size ?? 0).toBe(0);
  });
});

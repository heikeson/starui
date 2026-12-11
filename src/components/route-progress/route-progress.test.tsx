/**
 * @file 路由进度条测试
 * @description 覆盖延迟窗口不渲染、阶段切换、收尾复位与卸载清理。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 22:04
 */
import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RouteProgress } from "./route-progress";

function bar(container: HTMLElement) {
  return container.querySelector("[data-star-route-progress]");
}

describe("RouteProgress", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it("未激活时不渲染任何像素", () => {
    const { container } = render(<RouteProgress />);

    expect(bar(container)).toBeNull();
  });

  it("延迟窗口内结束的导航完全不出现", () => {
    const { container, rerender } = render(<RouteProgress active />);

    act(() => {
      vi.advanceTimersByTime(60);
    });
    rerender(<RouteProgress active={false} />);
    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(bar(container)).toBeNull();
  });

  it("超过延迟后进入 running，结束后走 finishing 再复位", () => {
    const { container, rerender } = render(<RouteProgress active delay={100} />);

    act(() => {
      vi.advanceTimersByTime(120);
    });
    expect(bar(container)).toHaveAttribute("data-state", "running");

    rerender(<RouteProgress active={false} delay={100} />);
    expect(bar(container)).toHaveAttribute("data-state", "finishing");

    act(() => {
      vi.advanceTimersByTime(320);
    });
    expect(bar(container)).toBeNull();
  });

  it("方向、高度与层级可通过 props 覆盖", () => {
    const { container } = render(
      <RouteProgress active delay={0} height={4} position="bottom" tone="danger" zIndex={5} />,
    );

    act(() => {
      vi.advanceTimersByTime(1);
    });

    const element = bar(container) as HTMLElement;
    expect(element).toHaveAttribute("data-position", "bottom");
    expect(element).toHaveAttribute("data-tone", "danger");
    expect(element.style.height).toBe("4px");
    expect(element.style.zIndex).toBe("5");
    expect(element).toHaveAttribute("aria-hidden", "true");
  });

  it("卸载时清理定时器", () => {
    const { unmount } = render(<RouteProgress active delay={200} />);

    unmount();

    expect(vi.getTimerCount()).toBe(0);
  });
});

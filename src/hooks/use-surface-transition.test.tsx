import { afterEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useSurfaceTransition } from "./use-surface-transition";
import { defineStylePack } from "../components/theme-provider/style-pack";
import { resetViewTransition } from "../lib/view-transition";

const sketch = defineStylePack({
  id: "sketch",
  label: "手绘",
  css: "a{}",
  transition: { effect: "reveal", duration: 320 },
});

afterEach(() => {
  resetViewTransition();
  Reflect.deleteProperty(document, "startViewTransition");
  for (const name of [
    "data-star-surface-transition",
    "data-star-surface-from",
    "data-star-surface-to",
    "data-star-surface-effect",
    "data-star-surface-reduced",
  ]) {
    document.documentElement.removeAttribute(name);
  }
});

describe("useSurfaceTransition", () => {
  it("从目标材质包读取动画配置并同步执行 apply", async () => {
    const calls: Array<() => void> = [];
    let finish: (() => void) | null = null;
    const finished = new Promise<void>((resolve) => {
      finish = resolve;
    });
    Object.defineProperty(document, "startViewTransition", {
      value: vi.fn((callback: () => void) => {
        calls.push(callback);
        return { finished };
      }),
      configurable: true,
      writable: true,
    });
    const { result } = renderHook(() =>
      useSurfaceTransition({ surface: "plain", packs: [sketch] }),
    );
    const apply = vi.fn();

    act(() => {
      result.current.transitionSurface({ next: "sketch", apply });
    });

    expect(
      document.documentElement.getAttribute("data-star-surface-effect"),
    ).toBe("reveal");
    expect(result.current.isTransitioning).toBe(true);
    expect(apply).not.toHaveBeenCalled();
    calls[0]();
    expect(apply).toHaveBeenCalledTimes(1);
    await act(async () => {
      finish?.();
      await Promise.resolve();
    });
    expect(result.current.isTransitioning).toBe(false);
  });

  it("目标材质不存在时回落到默认过渡并执行 apply", () => {
    const { result } = renderHook(() =>
      useSurfaceTransition({ surface: "plain", packs: [sketch] }),
    );
    const apply = vi.fn();
    act(() => {
      result.current.transitionSurface({ next: "default", apply });
    });
    expect(apply).toHaveBeenCalledTimes(1);
  });
});

import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useControllableState } from "./use-controllable-state";

describe("useControllableState", () => {
  it("受控时以外部值为准，并照常回调", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useControllableState({ value: "a", defaultValue: "b", onChange }),
    );

    expect(result.current[0]).toBe("a");
    act(() => result.current[1]("c"));
    expect(onChange).toHaveBeenCalledWith("c");
    // 受控模式下内部状态不接管
    expect(result.current[0]).toBe("a");
  });

  it("非受控时内部状态生效", () => {
    const { result } = renderHook(() =>
      useControllableState<string>({ defaultValue: "b" }),
    );

    act(() => result.current[1]("c"));
    expect(result.current[0]).toBe("c");
  });

  it("受控切到非受控时接住最后一次受控值，不弹回 defaultValue", () => {
    const { result, rerender } = renderHook(
      ({ value }: { value?: string }) =>
        useControllableState<string>({ value, defaultValue: "b" }),
      { initialProps: { value: "a" } as { value?: string } },
    );

    expect(result.current[0]).toBe("a");
    rerender({ value: undefined });
    expect(result.current[0]).toBe("a");
  });
});
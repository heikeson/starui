import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render } from "@testing-library/react";
import { Typewriter } from "./typewriter";

describe("Typewriter", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("逐字打出整段文本", () => {
    vi.useFakeTimers();
    const { container } = render(<Typewriter text="ab cd" speed={10} />);

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(container.textContent).toContain("ab cd");
  });

  it("显示光标标记", () => {
    vi.useFakeTimers();
    const { container } = render(<Typewriter text="x" speed={10} />);

    expect(container.querySelector("[data-star-caret]")).not.toBeNull();
  });

  it("cursor 为 false 时不渲染光标", () => {
    vi.useFakeTimers();
    const { container } = render(<Typewriter text="xy" speed={10} cursor={false} />);

    expect(container.querySelector("[data-star-caret]")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(container.textContent).toContain("xy");
  });
});

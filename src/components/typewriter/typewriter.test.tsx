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

  it("多段文本 delete 模式且 loop=false 时，擦完最后一段就停住", () => {
    vi.useFakeTimers();
    const { container } = render(
      <Typewriter text={["ab", "cd"]} variant="delete" speed={10} hold={20} loop={false} />,
    );

    act(() => {
      vi.advanceTimersByTime(45);
    });
    expect(container.textContent).toBe("cd");

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(container.textContent).toBe("");
  });

  it("text 变化后从头开始，不会停在已不存在的段上", () => {
    vi.useFakeTimers();
    const { container, rerender } = render(
      <Typewriter text={["ab", "cd"]} speed={10} hold={20} />,
    );

    act(() => {
      vi.advanceTimersByTime(50);
    });
    act(() => {
      vi.advanceTimersByTime(30);
    });
    expect(container.textContent).toBe("cd");

    rerender(<Typewriter text="xyz" speed={10} hold={20} />);
    act(() => {
      vi.advanceTimersByTime(40);
    });
    expect(container.textContent).toContain("xyz");
  });
});

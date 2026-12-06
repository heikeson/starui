import { describe, expect, it } from "vitest";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { Cursor } from "./cursor";

describe("Cursor", () => {
  it("启用后写入形态与混合模式", async () => {
    const { container } = render(<Cursor variant="crosshair" blendMode="difference" />);
    await waitFor(() => expect(container.querySelector("[data-variant]")).not.toBeNull());
    const node = container.firstElementChild as HTMLElement;
    expect(node).toHaveAttribute("data-variant", "crosshair");
    expect(node).toHaveClass("mix-blend-difference");
  });

  it("trail=on 渲染五个拖尾点", async () => {
    const { container } = render(<Cursor trail="on" />);
    await waitFor(() => expect(container.querySelectorAll("[data-star-cursor-dot]")).toHaveLength(5));
  });

  it("trail=off 只渲染一个点", async () => {
    const { container } = render(<Cursor />);
    await waitFor(() => expect(container.querySelectorAll("[data-star-cursor-dot]")).toHaveLength(1));
  });

  it("指针移动写入 transform", async () => {
    const { container } = render(<Cursor size="lg" />);
    await waitFor(() => expect(container.querySelector("[data-star-cursor-dot]")).not.toBeNull());
    fireEvent(window, new MouseEvent("pointermove", { bubbles: true, clientX: 32, clientY: 48 }));
    const dot = container.querySelector("[data-star-cursor-dot]") as HTMLElement;
    await waitFor(() => expect(dot.style.transform).toContain("translate3d(32px, 48px, 0)"));
    expect(dot.style.width).toBe("28px");
  });

  it("触屏设备不渲染", async () => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: query === "(pointer: coarse)",
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;
    const { container } = render(<Cursor />);
    await waitFor(() => expect(container.firstElementChild).toBeNull());
    window.matchMedia = original;
  });
});

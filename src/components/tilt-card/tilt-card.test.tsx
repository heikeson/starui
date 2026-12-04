import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { TiltCard } from "./tilt-card";

describe("TiltCard", () => {
  it("减弱动效时指针移动不产生 transform", () => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;

    const raf = vi.spyOn(window, "requestAnimationFrame");
    render(<TiltCard data-testid="tilt">卡片</TiltCard>);

    fireEvent.pointerMove(screen.getByTestId("tilt"), { clientX: 10, clientY: 10 });

    expect(screen.getByTestId("tilt").style.transform).toBe("");
    expect(raf).not.toHaveBeenCalled();
    window.matchMedia = original;
  });
});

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

  it("animated 为 false 时不响应指针并保留高光开关标记", () => {
    const raf = vi.spyOn(window, "requestAnimationFrame");
    render(<TiltCard data-testid="tilt" animated={false} glare={false} />);
    const tilt = screen.getByTestId("tilt");

    fireEvent.pointerMove(tilt, { clientX: 20, clientY: 20 });

    expect(tilt.style.transform).toBe("");
    expect(tilt).toHaveAttribute("data-glare", "false");
    expect(raf).not.toHaveBeenCalled();
  });

  it("默认开启高光并写出高光强度标记", () => {
    render(<TiltCard data-testid="tilt" glareIntensity="strong" />);
    const tilt = screen.getByTestId("tilt");

    expect(tilt).toHaveAttribute("data-glare", "true");
    expect(tilt).toHaveAttribute("data-glare-intensity", "strong");
  });
});

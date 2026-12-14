import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BlurFade } from "./blur-fade";

describe("BlurFade", () => {
  it("减弱动效时直接可见", () => {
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

    render(<BlurFade data-testid="fade">内容</BlurFade>);

    expect(screen.getByTestId("fade")).toHaveStyle({ opacity: "1", filter: "blur(0px)" });
    window.matchMedia = original;
  });

  it("animated 为 false 时直接可见并写出方向标记", () => {
    render(
      <BlurFade data-testid="fade" animated={false} direction="left">
        内容
      </BlurFade>,
    );
    const fade = screen.getByTestId("fade");

    expect(fade).toHaveStyle({ opacity: "1" });
    expect(fade).toHaveAttribute("data-direction", "left");
  });

  it("把延迟与时长写入过渡样式", () => {
    render(
      <BlurFade data-testid="fade" delay={120} duration={300} direction="up">
        内容
      </BlurFade>,
    );
    const fade = screen.getByTestId("fade");

    expect(fade.style.transitionDuration).toBe("300ms");
    expect(fade.style.transitionDelay).toBe("120ms");
    expect(fade).toHaveAttribute("data-direction", "up");
  });
});

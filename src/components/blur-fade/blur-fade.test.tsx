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
});

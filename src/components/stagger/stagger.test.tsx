import { describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { Stagger } from "./stagger";

describe("Stagger", () => {
  it("进入视口后切到 in 状态", async () => {
    const { container } = render(
      <Stagger>
        <div>一</div>
        <div>二</div>
      </Stagger>,
    );

    await waitFor(() => {
      expect(container.querySelector("[data-star-stagger]")).toHaveAttribute("data-state", "in");
    });
  });

  it("按 step 逐项写入 transition-delay", () => {
    const { container } = render(
      <Stagger step={80} delay={40}>
        <div>一</div>
        <div>二</div>
        <div>三</div>
      </Stagger>,
    );
    const items = container.querySelectorAll<HTMLElement>("[data-star-stagger] > *");

    expect(items[0]?.style.transitionDelay).toBe("40ms");
    expect(items[1]?.style.transitionDelay).toBe("120ms");
    expect(items[2]?.style.transitionDelay).toBe("200ms");
  });

  it("blur 写进滤镜变量，duration 写进时长变量；blur=0 时不写", () => {
    const { container, rerender } = render(
      <Stagger blur={4} duration={300}>
        <div>一</div>
      </Stagger>,
    );

    const root = () => container.querySelector<HTMLElement>("[data-star-stagger]");
    expect(root()?.style.getPropertyValue("--star-stagger-filter")).toBe("blur(4px)");
    expect(root()?.style.getPropertyValue("--star-stagger-duration")).toBe("300ms");

    rerender(
      <Stagger blur={0}>
        <div>一</div>
      </Stagger>,
    );
    expect(root()?.style.getPropertyValue("--star-stagger-filter")).toBe("");
  });

  it("animated 为 false 时首帧即为 in", () => {
    const { container } = render(
      <Stagger animated={false}>
        <div>一</div>
      </Stagger>,
    );

    expect(container.querySelector("[data-star-stagger]")).toHaveAttribute("data-state", "in");
    expect(container.querySelector("[data-star-stagger]")).toHaveAttribute("data-animated", "false");
  });
});

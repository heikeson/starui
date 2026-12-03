import { describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { NumberTicker } from "./number-ticker";

describe("NumberTicker", () => {
  it("首次渲染使用起始值并拼接前后缀", () => {
    const { container } = render(<NumberTicker value={1280} prefix="¥" suffix=" 元" />);

    expect(container.textContent).toBe("¥0 元");
  });

  it("duration 为 0 时直接跳到目标值并按小数位格式化", async () => {
    const { container, rerender } = render(
      <NumberTicker value={0} duration={0} decimals={1} suffix="k" />,
    );

    rerender(<NumberTicker value={1284.5} duration={0} decimals={1} suffix="k" />);

    await waitFor(() => expect(container.textContent).toBe("1,284.5k"));
  });

  it("系统要求减弱动效时不做插值", () => {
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

    const { container, rerender } = render(<NumberTicker value={0} />);
    rerender(<NumberTicker value={42} />);

    expect(container.textContent).toBe("42");
    window.matchMedia = original;
  });
});

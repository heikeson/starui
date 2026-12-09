import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { Countdown, splitRemaining } from "./countdown";

describe("splitRemaining", () => {
  it("把毫秒拆成天时分秒", () => {
    expect(splitRemaining(90_061_000)).toEqual({
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
      done: false,
    });
  });

  it("负数归零并标记结束", () => {
    expect(splitRemaining(-5)).toMatchObject({ hours: 0, done: true });
  });
});

describe("Countdown", () => {
  it("目标已过时显示 00:00:00", () => {
    render(<Countdown to={Date.now() - 1000} />);

    expect(screen.getByRole("timer")).toHaveTextContent("00:00:00");
  });

  it("onEnd 只触发一次，父组件换回调也不会再触发", async () => {
    const first = vi.fn();
    const second = vi.fn();
    const target = Date.now() - 5000;

    const { rerender } = render(<Countdown to={target} onEnd={first} />);
    // 父组件重渲染换一个新回调：旧实现会重建 interval 并再触发一次
    rerender(<Countdown to={target} onEnd={second} />);

    await waitFor(() => expect(first.mock.calls.length + second.mock.calls.length).toBe(1), {
      timeout: 2500,
    });

    rerender(<Countdown to={target} onEnd={second} />);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    expect(first.mock.calls.length + second.mock.calls.length).toBe(1);
  });
});

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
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
});

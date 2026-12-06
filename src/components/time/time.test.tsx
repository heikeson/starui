import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import dayjs from "dayjs";
import { formatTime, Time } from "./time";

describe("Time", () => {
  it("formatTime 绝对格式", () => {
    expect(formatTime(new Date(2026, 11, 6, 8, 5), "absolute")).toBe("2026-12-06 08:05");
  });

  it("formatTime 日历格式区分今天与昨天", () => {
    const today = dayjs().hour(9).minute(30).second(0);
    expect(formatTime(today.toDate(), "calendar")).toBe("今天 09:30");
    const yesterday = today.subtract(1, "day");
    expect(formatTime(yesterday.toDate(), "calendar")).toBe(`昨天 ${yesterday.format("HH:mm")}`);
  });

  it("formatTime 非法值返回占位", () => {
    expect(formatTime("not-a-date", "relative")).toBe("—");
  });

  it("渲染 time 元素与悬浮绝对时间", () => {
    const value = new Date(2026, 11, 6, 8, 5, 9);
    render(<Time value={value} format="absolute" />);
    const node = screen.getByText("2026-12-06 08:05");
    expect(node.tagName).toBe("TIME");
    expect(node).toHaveAttribute("dateTime", dayjs(value).toISOString());
    expect(node).toHaveAttribute("title", "2026-12-06 08:05:09");
    expect(node).toHaveAttribute("data-format", "absolute");
  });

  it("title=false 不写悬浮提示", () => {
    render(<Time value={new Date(2026, 11, 6)} format="absolute" title={false} />);
    expect(screen.getByText("2026-12-06 00:00")).not.toHaveAttribute("title");
  });
});

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input } from "./input";

describe("Input 进阶档位", () => {
  it("status 写入 data-status", () => {
    const { container } = render(<Input status="warning" defaultValue="待确认" />);
    expect(container.querySelector("[data-status='warning']")).not.toBeNull();
  });

  it("showCount 渲染字数与上限", () => {
    render(<Input showCount maxLength={10} defaultValue="abc" />);
    expect(screen.getByText("3 / 10")).toBeVisible();
  });

  it("addonBefore / addonAfter 渲染附加区", () => {
    render(<Input addonBefore="https://" addonAfter=".com" placeholder="域名" />);
    expect(screen.getByText("https://")).toBeVisible();
    expect(screen.getByText(".com")).toBeVisible();
    expect(screen.getByPlaceholderText("域名")).toBeVisible();
  });

  it("无槽位时仍渲染单个 input", () => {
    const { container } = render(<Input placeholder="纯输入" />);
    expect(container.querySelectorAll("input")).toHaveLength(1);
    expect(container.querySelector("div")).toBeNull();
  });
});

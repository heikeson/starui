/**
 * @file 二维码展示测试
 * @description 覆盖四态切换不塌高、图片失败降级、重试键的显示条件与可访问名称。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 22:04
 */
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { QRCode } from "./qr-code";

const IMAGE = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg'/>";

describe("QRCode", () => {
  it("idle 只渲染固定尺寸的空框", () => {
    const { container } = render(<QRCode size="sm" />);
    const root = container.querySelector("[data-star-qr-code]") as HTMLElement;
    const frame = container.querySelector("[data-star-qr-code-frame]") as HTMLElement;

    expect(root).toHaveAttribute("data-state", "idle");
    expect(frame.style.width).toBe("160px");
    expect(frame.style.height).toBe("160px");
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("loading 用同尺寸骨架占位并标记 aria-busy", () => {
    const { container } = render(<QRCode status="loading" size={200} />);
    const root = container.querySelector("[data-star-qr-code]") as HTMLElement;
    const frame = container.querySelector("[data-star-qr-code-frame]") as HTMLElement;

    expect(root).toHaveAttribute("aria-busy", "true");
    expect(frame.style.width).toBe("200px");
    expect(container.querySelector("[data-star-skeleton]")).not.toBeNull();
  });

  it("ready 渲染图片，alt 带原始文本", () => {
    render(<QRCode status="ready" src={IMAGE} value="https://example.com/post" />);

    expect(screen.getByRole("img", { name: "二维码：https://example.com/post" })).toBeVisible();
  });

  it("ready 但没有 src 视为 error", () => {
    const { container } = render(<QRCode status="ready" value="https://example.com" />);

    expect(container.querySelector("[data-star-qr-code]")).toHaveAttribute("data-state", "error");
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("图片加载失败自动降级为 error", () => {
    const { container } = render(<QRCode status="ready" src={IMAGE} />);

    fireEvent.error(screen.getByRole("img"));

    expect(container.querySelector("[data-star-qr-code]")).toHaveAttribute("data-state", "error");
  });

  it("无 onRetry 时不渲染重试键，有则出现", () => {
    const { rerender } = render(<QRCode status="error" />);
    expect(screen.queryByRole("button", { name: "重试" })).toBeNull();

    const onRetry = vi.fn();
    rerender(<QRCode status="error" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: "重试" }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("失败槽可用 fallback 整体替换", () => {
    render(<QRCode status="error" fallback={<p>自定义失败</p>} />);

    expect(screen.getByText("自定义失败")).toBeVisible();
    expect(screen.queryByText("二维码生成失败")).toBeNull();
  });
});

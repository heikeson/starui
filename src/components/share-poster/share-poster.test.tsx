/**
 * @file 分享海报测试
 * @description 覆盖三态、比例容器、下载链接与回调两种形态、文件名与禁用表达。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 22:04
 */
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SharePoster } from "./share-poster";

const IMAGE = "blob:https://example.com/poster";

describe("SharePoster", () => {
  it("idle 保留比例框与禁用的下载入口", () => {
    const { container } = render(<SharePoster />);
    const preview = container.querySelector("[data-star-share-poster-preview]") as HTMLElement;
    const root = container.querySelector("[data-star-share-poster]") as HTMLElement;

    expect(root).toHaveAttribute("data-state", "idle");
    expect(preview.style.aspectRatio).toBe("0.8");
    expect(screen.getByText("下载海报")).toHaveAttribute("aria-disabled", "true");
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("rendering 显示生成中文案，并标记 aria-busy", () => {
    const { container } = render(<SharePoster status="rendering" />);

    expect(container.querySelector("[data-star-share-poster]")).toHaveAttribute(
      "aria-busy",
      "true",
    );
    expect(screen.getByText("海报生成中…")).toBeVisible();
    expect(screen.getByText("生成中")).toBeVisible();
  });

  it("ready 时渲染图片与真下载链接", () => {
    render(<SharePoster status="ready" src={IMAGE} fileName="poster-2026.png" />);

    const link = screen.getByRole("link", { name: "下载海报" });
    expect(link).toHaveAttribute("href", IMAGE);
    expect(link).toHaveAttribute("download", "poster-2026.png");
    expect(screen.getByRole("img", { name: "分享海报" })).toBeVisible();
  });

  it("onDownload 走回调按钮，ready 前不可点击", () => {
    const onDownload = vi.fn();
    const { rerender } = render(<SharePoster status="idle" onDownload={onDownload} />);

    const disabled = screen.getByRole("button", { name: "下载海报" });
    expect(disabled).toBeDisabled();
    fireEvent.click(disabled);
    expect(onDownload).not.toHaveBeenCalled();

    rerender(<SharePoster status="ready" src={IMAGE} onDownload={onDownload} />);
    fireEvent.click(screen.getByRole("button", { name: "下载海报" }));
    expect(onDownload).toHaveBeenCalledTimes(1);
  });

  it("ready 但没有 src 视为 error，并可替换失败槽", () => {
    const { container, rerender } = render(<SharePoster status="ready" />);
    expect(container.querySelector("[data-star-share-poster]")).toHaveAttribute(
      "data-state",
      "error",
    );

    rerender(<SharePoster status="error" retry={<p>换一张再试</p>} />);
    expect(screen.getByText("换一张再试")).toBeVisible();
  });

  it("比例与最大高度可通过 props 覆盖", () => {
    const { container } = render(<SharePoster aspect={1} maxHeight="40dvh" />);
    const preview = container.querySelector("[data-star-share-poster-preview]") as HTMLElement;

    expect(preview.style.aspectRatio).toBe("1");
    expect(preview.style.maxHeight).toBe("40dvh");
  });
});

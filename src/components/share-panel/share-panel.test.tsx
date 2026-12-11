/**
 * @file 分享面板测试
 * @description 覆盖 portal 面板、无遮罩、渠道渲染与禁用、点击复制、Esc / 点外部关闭与槽位。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 23:20 对齐站点实现：无遮罩 portal 面板、poster 槽与整宽渠道按钮
 */
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SharePanel, type ShareChannel } from "./share-panel";

const channels: ShareChannel[] = [
  {
    key: "x",
    label: "微博",
    icon: <span aria-hidden="true">W</span>,
    href: "https://example.com/share",
  },
  { key: "copy", label: "复制", icon: <span aria-hidden="true">C</span>, onClick: vi.fn() },
  { key: "mail", label: "邮件", icon: <span aria-hidden="true">M</span>, disabled: true },
];

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("SharePanel", () => {
  it("打开时 portal 到 body，渲染无遮罩对话框", () => {
    const { container } = render(<SharePanel open />);
    const dialog = screen.getByRole("dialog", { name: "分享海报" });

    expect(container.querySelector("[data-star-share-panel]")).toBeNull();
    expect(dialog.closest("body")).toBe(document.body);
    expect(dialog).toHaveAttribute("data-star-share-panel", "");
    expect(document.querySelector("[data-star-mask]")).toBeNull();
    expect(screen.getByRole("heading", { name: "分享海报" })).toBeVisible();
  });

  it("关闭时不渲染任何节点", () => {
    const { container } = render(<SharePanel open={false} />);

    expect(container.querySelector("[data-star-share-panel]")).toBeNull();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("渠道按有无 href 渲染链接或按钮，禁用项跳过 Tab 顺序", () => {
    render(<SharePanel open channels={channels} />);

    const link = screen.getByRole("link", { name: "微博" });
    expect(link).toHaveAttribute("href", "https://example.com/share");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");

    const button = screen.getByRole("button", { name: "复制" });
    fireEvent.click(button);
    expect(channels[1].onClick).toHaveBeenCalledTimes(1);

    const disabled = screen.getByRole("button", { name: "邮件" });
    expect(disabled).toBeDisabled();
    expect(disabled).toHaveAttribute("tabindex", "-1");
  });

  it("品牌色落到渠道按钮的内联样式", () => {
    render(
      <SharePanel
        open
        channels={[
          {
            key: "qq",
            label: "QQ",
            icon: <span aria-hidden="true">Q</span>,
            color: "#12b7f5",
          },
        ]}
      />,
    );

    expect(screen.getByRole("button", { name: "QQ" }).style.backgroundColor).toBe(
      "rgb(18, 183, 245)",
    );
  });

  it("链接框是整行按钮，点击复制并播报", () => {
    const onCopy = vi.fn();
    render(<SharePanel open link="https://example.com/post" onCopy={onCopy} />);

    const linkBox = screen.getByRole("button", {
      name: /点击复制链接：https:\/\/example\.com\/post/,
    });
    expect(linkBox).toHaveTextContent("https://example.com/post");

    fireEvent.click(linkBox);

    expect(onCopy).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status")).toHaveTextContent("点击复制链接：已复制");
    expect(linkBox).toHaveTextContent("已复制");
  });

  it("Esc 关闭并回调 false", () => {
    const onOpenChange = vi.fn();
    render(<SharePanel open onOpenChange={onOpenChange} />);

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("closeOnEscape 为 false 时 Esc 不关闭", () => {
    const onOpenChange = vi.fn();
    render(<SharePanel open closeOnEscape={false} onOpenChange={onOpenChange} />);

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("点面板外部关闭，点面板内部不关闭", () => {
    const onOpenChange = vi.fn();
    render(<SharePanel open onOpenChange={onOpenChange} />);

    fireEvent.pointerDown(screen.getByRole("dialog"));
    expect(onOpenChange).not.toHaveBeenCalled();

    fireEvent.pointerDown(document.body);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("关闭按钮可点，关闭后焦点归还触发元素", () => {
    const onOpenChange = vi.fn();
    const trigger = document.createElement("button");
    document.body.appendChild(trigger);
    trigger.focus();

    const { rerender } = render(<SharePanel open onOpenChange={onOpenChange} />);
    fireEvent.click(screen.getByRole("button", { name: "关闭分享面板" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);

    rerender(<SharePanel open={false} onOpenChange={onOpenChange} />);
    expect(trigger).toHaveFocus();

    trigger.remove();
  });

  it("poster、extra 与 footer 各自进入对应槽位", () => {
    const { container } = render(
      <SharePanel
        open
        poster={<p>海报槽</p>}
        extra={<p>下载槽</p>}
        footer={<button type="button">完成</button>}
      />,
    );

    expect(container.ownerDocument.querySelector("[data-star-share-panel-poster]")).toHaveTextContent(
      "海报槽",
    );
    expect(container.ownerDocument.querySelector("[data-star-share-panel-extra]")).toHaveTextContent(
      "下载槽",
    );
    expect(screen.getByRole("button", { name: "完成" })).toBeVisible();
  });
});

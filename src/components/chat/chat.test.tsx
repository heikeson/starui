/**
 * @file 对话消息测试
 * @description 覆盖空态 / 骨架 / 列表语义、角色与状态钩子、流式光标、重试与操作槽。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 22:04
 */
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ChatList, ChatMessage } from "./chat";

describe("ChatList", () => {
  it("无消息时显示内置空态", () => {
    render(<ChatList />);

    expect(screen.getByRole("log")).toBeInTheDocument();
    expect(screen.getByText("暂无消息")).toBeVisible();
  });

  it("loading 显示骨架并标记 aria-busy", () => {
    const { container } = render(<ChatList loading />);

    expect(screen.getByRole("log")).toHaveAttribute("aria-busy", "true");
    expect(container.querySelectorAll("[data-star-skeleton]").length).toBeGreaterThan(0);
  });

  it("busy 期间同样标记 aria-busy，避免逐字播报", () => {
    render(
      <ChatList busy>
        <ChatMessage>流式内容</ChatMessage>
      </ChatList>,
    );

    expect(screen.getByRole("log")).toHaveAttribute("aria-busy", "true");
  });

  it("maxHeight 与 aria-label 可覆盖", () => {
    render(<ChatList maxHeight="30dvh" aria-label="文章对话" />);

    const list = screen.getByRole("log", { name: "文章对话" });
    expect(list.style.maxHeight).toBe("30dvh");
  });
});

describe("ChatMessage", () => {
  it("用户消息靠右并输出角色钩子", () => {
    const { container } = render(
      <ChatMessage role="user" name="我">
        你好
      </ChatMessage>,
    );
    const message = container.querySelector("[data-star-chat-message]") as HTMLElement;

    expect(message).toHaveAttribute("data-role", "user");
    expect(message).toHaveAttribute("data-status", "sent");
    expect(message).toHaveClass("flex-row-reverse");
    expect(screen.getByRole("article", { name: "我的消息" })).toBeVisible();
  });

  it("streaming 有光标，切到 sent 后消失", () => {
    const { container, rerender } = render(<ChatMessage status="streaming">生成中</ChatMessage>);

    expect(container.querySelector("[data-star-caret]")).not.toBeNull();

    rerender(<ChatMessage status="sent">生成完</ChatMessage>);
    expect(container.querySelector("[data-star-caret]")).toBeNull();
  });

  it("pending 降到 70% 并补三点占位", () => {
    const { container } = render(<ChatMessage status="pending" />);

    expect(container.querySelector("[data-star-chat-message-typing]")).not.toBeNull();
    expect(container.querySelector("[data-star-chat-message-bubble]")).toHaveClass("opacity-70");
  });

  it("error 出重试键，回调可点", () => {
    const onRetry = vi.fn();
    render(
      <ChatMessage status="error" onRetry={onRetry}>
        出错了
      </ChatMessage>,
    );

    fireEvent.click(screen.getByRole("button", { name: "重试" }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("头像与操作槽按传入渲染", () => {
    const { container } = render(
      <ChatMessage avatar={<span>头像</span>} actions={<button type="button">复制</button>}>
        内容
      </ChatMessage>,
    );

    expect(screen.getByText("头像")).toBeVisible();
    expect(container.querySelector("[data-star-chat-message-actions]")).toHaveTextContent("复制");
  });

  it("不传头像时用角色首字母兜底", () => {
    const { container } = render(<ChatMessage role="assistant">内容</ChatMessage>);

    expect(container.querySelector("[data-star-avatar]")).toHaveTextContent("A");
  });
});

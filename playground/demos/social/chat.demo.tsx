import { useState } from "react";
import { Button, ChatList, ChatMessage, Tag } from "@heikeson/starui";

/** 对话消息：角色、状态、吸底与操作槽。 */
export function ChatDemo() {
  const [streaming, setStreaming] = useState(true);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => setStreaming((value) => !value)}>
          {streaming ? "结束流式" : "模拟流式"}
        </Button>
        <Tag color={streaming ? "info" : "default"}>{streaming ? "streaming" : "sent"}</Tag>
      </div>

      <ChatList
        busy={streaming}
        maxHeight="46dvh"
        className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)]"
      >
        <ChatMessage role="user" name="读者" time="22:01">
          这篇文章里的 A5 口径具体指什么？
        </ChatMessage>
        <ChatMessage
          role="assistant"
          name="AI 助手"
          time="22:01"
          actions={
            <Button size="sm" type="text">
              复制
            </Button>
          }
        >
          API、状态、行为、槽位、密度五个维度：props 与参考实现逐字段对照，状态矩阵各有独立视觉，
          键盘全路径可达，槽位留给宿主组合，尺寸按同一套控件阶梯。
        </ChatMessage>
        <ChatMessage role="assistant" name="AI 助手" status={streaming ? "streaming" : "sent"}>
          如果只关心前台展示，先看 QRCode 与 SharePanel；评论区则直接用 CommentList 接扁平数据。
        </ChatMessage>
        <ChatMessage role="user" name="读者" status="pending">
          正在发送……
        </ChatMessage>
        <ChatMessage
          role="assistant"
          name="AI 助手"
          status="error"
          onRetry={() => undefined}
        >
          网络中断，重试会重新拉取这一条。
        </ChatMessage>
        <ChatMessage role="system" time="22:02">
          会话已开启「只读历史」模式。
        </ChatMessage>
      </ChatList>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        列表只在用户位于底部时吸底，读历史时新消息不会把视图顶走；输入区与 Markdown 解析留在宿主。
      </p>
    </div>
  );
}

import { useState } from "react";
import { Button, ChatList, ChatMessage, Tag } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 对话消息：角色、状态、吸底与操作槽。 */
export function ChatDemo() {
  const { t } = useI18n();
  const [streaming, setStreaming] = useState(true);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => setStreaming((value) => !value)}>
          {streaming ? t("结束流式", "Stop streaming") : t("模拟流式", "Simulate streaming")}
        </Button>
        <Tag color={streaming ? "info" : "default"}>{streaming ? "streaming" : "sent"}</Tag>
      </div>

      <ChatList
        busy={streaming}
        maxHeight="46dvh"
        className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)]"
      >
        <ChatMessage role="user" name={t("读者", "Reader")} time="22:01">
          {t(
            "这篇文章里的 A5 口径具体指什么？",
            "What exactly does the A5 definition in this article refer to?",
          )}
        </ChatMessage>
        <ChatMessage
          role="assistant"
          name={t("AI 助手", "AI Assistant")}
          time="22:01"
          actions={
            <Button size="sm" type="text">
              {t("复制", "Copy")}
            </Button>
          }
        >
          {t(
            "API、状态、行为、槽位、密度五个维度：props 与参考实现逐字段对照，状态矩阵各有独立视觉，键盘全路径可达，槽位留给宿主组合，尺寸按同一套控件阶梯。",
            "Five dimensions—API, state, behavior, slots, and density: props are compared field by field against the reference implementation, each state matrix has its own visuals, every path is keyboard-accessible, slots are left for host composition, and sizes follow the same control scale.",
          )}
        </ChatMessage>
        <ChatMessage
          role="assistant"
          name={t("AI 助手", "AI Assistant")}
          status={streaming ? "streaming" : "sent"}
        >
          {t(
            "如果只关心前台展示，先看 QRCode 与 SharePanel；评论区则直接用 CommentList 接扁平数据。",
            "If you only care about front-end display, start with QRCode and SharePanel; for comments, use CommentList directly with flat data.",
          )}
        </ChatMessage>
        <ChatMessage role="user" name={t("读者", "Reader")} status="pending">
          {t("正在发送……", "Sending…")}
        </ChatMessage>
        <ChatMessage
          role="assistant"
          name={t("AI 助手", "AI Assistant")}
          status="error"
          onRetry={() => undefined}
        >
          {t(
            "网络中断，重试会重新拉取这一条。",
            "Network interrupted; retrying will refetch this message.",
          )}
        </ChatMessage>
        <ChatMessage role="system" time="22:02">
          {t(
            "会话已开启「只读历史」模式。",
            "The session has enabled “read-only history” mode.",
          )}
        </ChatMessage>
      </ChatList>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        {t(
          "列表只在用户位于底部时吸底，读历史时新消息不会把视图顶走；输入区与 Markdown 解析留在宿主。",
          "The list only sticks to the bottom when the user is at the bottom, so new messages won't push the view away while reading history; the input area and Markdown parsing stay in the host.",
        )}
      </p>
    </div>
  );
}

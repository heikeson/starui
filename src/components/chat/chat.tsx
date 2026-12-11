/**
 * @file 对话消息
 * @description `ChatList`（滚动容器 + 自动吸底）与 `ChatMessage`（角色气泡 + 状态 + 操作槽）。
 *              输入区与 Markdown 解析都留在宿主，库只负责排版、吸底与流式光标。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 22:04
 */
"use client";

import {
  Children,
  useEffect,
  useRef,
  type HTMLAttributes,
  type ReactNode,
  type UIEvent,
} from "react";
import { cn } from "../../lib/cn";
import { Avatar } from "../avatar";
import { Button } from "../button";
import { EmptyState } from "../empty-state";
import { Skeleton } from "../skeleton";

/** 发言人角色 */
export type ChatRole = "user" | "assistant" | "system";

/** 消息状态：streaming 尾部带光标，error 出重试 */
export type ChatStatus = "sent" | "pending" | "streaming" | "error";

/** 距底多少像素内视为「在底部」 */
const STICK_THRESHOLD = 24;

const ROLE_INITIAL: Record<ChatRole, string> = {
  user: "U",
  assistant: "A",
  system: "S",
};

/** 对话列表属性 */
export interface ChatListProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** 消息节点 */
  children?: ReactNode;
  /** 新内容追加时吸底；用户手动上滚后停止，回到底部恢复，默认 true */
  autoScroll?: boolean;
  /** 列表最大高度，超出内部滚动，默认 60dvh */
  maxHeight?: string;
  /** 空态，默认 EmptyState inline */
  empty?: ReactNode;
  /** 首屏骨架 */
  loading?: boolean;
  /** 流式输出期间置 true：容器 aria-busy，避免逐字播报 */
  busy?: boolean;
}

/** 单条消息属性 */
export interface ChatMessageProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "role"> {
  /** 发言人角色，默认 assistant */
  role?: ChatRole;
  /** 消息状态，默认 sent */
  status?: ChatStatus;
  /** 头像槽；不传时用角色首字母 Avatar */
  avatar?: ReactNode;
  /** 发言人名称 */
  name?: string;
  /** 已格式化时间（库不格式化时间） */
  time?: string;
  /** 内容槽（宿主传渲染好的节点） */
  children?: ReactNode;
  /** 气泡下方操作槽（复制 / 重生成） */
  actions?: ReactNode;
  /** error 态重试 */
  onRetry?: () => void;
  /** 重试文案，默认「重试」 */
  retryLabel?: string;
  /** 气泡内边距与字号档，默认 md */
  size?: "sm" | "md";
}

/**
 * 对话列表
 * 用 `scrollTop` 判定是否在底部：只有用户在底部时才吸底，读历史时新消息不会把视图顶走。
 * @param props 消息、吸底开关、最大高度与空态 / 骨架
 * @returns 列表容器
 */
export function ChatList({
  children,
  autoScroll = true,
  maxHeight = "60dvh",
  empty,
  loading = false,
  busy = false,
  className,
  onScroll,
  ...props
}: ChatListProps) {
  const ref = useRef<HTMLDivElement>(null);
  const stickRef = useRef(true);
  const count = Children.count(children);

  // 新内容追加后吸底；用户上滚时 stickRef 已置假，这里自然不再跟随
  useEffect(() => {
    const element = ref.current;
    if (!element || !autoScroll || !stickRef.current) return;
    element.scrollTop = element.scrollHeight;
  }, [children, autoScroll]);

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const element = event.currentTarget;
    stickRef.current = element.scrollHeight - element.scrollTop - element.clientHeight < STICK_THRESHOLD;
    onScroll?.(event);
  }

  return (
    <div
      ref={ref}
      data-star-chat=""
      data-star-chat-list=""
      data-star-scroll=""
      role="log"
      aria-live="polite"
      aria-label="对话消息"
      aria-busy={loading || busy || undefined}
      style={{ maxHeight }}
      onScroll={handleScroll}
      className={cn("flex min-h-0 flex-col gap-3 overflow-y-auto overscroll-contain p-1", className)}
      {...props}
    >
      {loading ? (
        <div className="flex flex-col gap-3" aria-hidden="true">
          {[0, 1, 2].map((index) => (
            <div key={index} className="flex gap-2">
              <Skeleton variant="circular" width={32} height={32} />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton variant="text" width="30%" />
                <Skeleton variant="rounded" height={44} />
              </div>
            </div>
          ))}
        </div>
      ) : count === 0 ? (
        (empty ?? <EmptyState variant="inline" size="sm" title="暂无消息" description="开始对话后会在这里显示。" />)
      ) : (
        children
      )}
    </div>
  );
}

/**
 * 单条消息
 * 用户消息靠右、助手与系统消息靠左；pending 降透明并补三点占位，
 * streaming 尾部挂一个共享光标钩子，error 出描边与重试。
 * @param props 角色、状态、头像、内容与操作槽
 * @returns 消息节点
 */
export function ChatMessage({
  role = "assistant",
  status = "sent",
  avatar,
  name,
  time,
  children,
  actions,
  onRetry,
  retryLabel = "重试",
  size = "md",
  className,
  ...props
}: ChatMessageProps) {
  const isUser = role === "user";
  const initial = name?.slice(0, 1) || ROLE_INITIAL[role];
  const bubbleTone = isUser
    ? "bg-[var(--star-primary)] text-[var(--star-primary-fg)]"
    : role === "system"
      ? "border border-[var(--star-border)] bg-transparent text-[var(--star-fg-2)]"
      : "bg-[var(--star-surface-2)] text-[var(--star-fg)]";

  return (
    <div
      data-star-chat-message=""
      data-role={role}
      data-status={status}
      data-size={size}
      role="article"
      aria-label={name ? `${name}的消息` : undefined}
      className={cn("flex min-w-0 gap-2", isUser ? "flex-row-reverse" : "flex-row", className)}
      {...props}
    >
      <span className="shrink-0">
        {avatar ?? (
          <Avatar size="small" alt={name}>
            {initial}
          </Avatar>
        )}
      </span>

      <div
        className={cn(
          "flex min-w-0 flex-col gap-1",
          isUser ? "items-end" : "items-start",
        )}
      >
        {name || time ? (
          <div
            data-star-chat-message-meta=""
            className="flex flex-wrap items-center gap-2 text-xs text-[var(--star-fg-3)]"
          >
            {name ? (
              <span className="min-w-0 truncate font-medium text-[var(--star-fg-2)]">{name}</span>
            ) : null}
            {time ? <span>{time}</span> : null}
          </div>
        ) : null}

        <div
          data-star-chat-message-bubble=""
          className={cn(
            "min-w-0 max-w-[min(42rem,100%)] break-words rounded-[var(--star-radius-md)]",
            size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-sm",
            "leading-relaxed",
            bubbleTone,
            status === "pending" && "opacity-70",
            status === "error" && "border border-[var(--star-danger)]",
          )}
        >
          {children}
          {status === "streaming" ? (
            <span
              data-star-caret=""
              data-star-motion=""
              aria-hidden="true"
              className="ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] bg-current align-middle"
            />
          ) : null}
          {status === "pending" ? (
            <span
              data-star-chat-message-typing=""
              data-star-motion=""
              aria-hidden="true"
              className="ml-0.5 inline-flex items-center gap-1 align-middle"
            >
              {[0, 1, 2].map((index) => (
                <span
                  key={index}
                  className="size-1.5 animate-pulse rounded-full bg-current opacity-60"
                  style={{ animationDelay: `${index * 120}ms` }}
                />
              ))}
            </span>
          ) : null}
        </div>

        {status === "error" && onRetry ? (
          <Button type="text" size="sm" onClick={onRetry}>
            {retryLabel}
          </Button>
        ) : null}

        {actions ? (
          <div data-star-chat-message-actions="" className="flex flex-wrap items-center gap-1">
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  );
}

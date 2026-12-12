/**
 * @file 扁平楼中楼列表
 * @description 只做列表渲染与「加载更多」：宿主把评论扁平化成数组，库按 `rootId`
 *              把子孙回复平铺回根评论卡片内，不建树、不逐级缩进、不解析内容。
 *              版式对齐站点实现：根评论为「头像 + 正文」卡片，回复以虚线分隔平铺在卡内，
 *              时间单独一行，「回复 @某人」放在昵称行末。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 23:10 按站点实现重排版式（头像列、时间行、虚线分隔、行内回复对象）
 */
"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Avatar } from "../avatar";
import { Button } from "../button";
import { Card } from "../card";
import { EmptyState } from "../empty-state";
import { Skeleton } from "../skeleton";

/** 评论作者 */
export interface CommentAuthor {
  /** 昵称 */
  name: string;
  /** 头像地址 */
  avatar?: string;
  /** 主页地址；有值时昵称可点击 */
  href?: string;
  /** 徽标槽（作者 / 楼主等） */
  badge?: ReactNode;
}

/** 一条已扁平化的评论 */
export interface CommentItem {
  /** 唯一键 */
  id: string;
  /** 0 = 根评论（自成卡片）；≥1 = 该根评论的子孙，平铺在根卡内 */
  depth: number;
  /** 同 depth:0 的分组键，子孙靠它归到根卡片 */
  rootId: string;
  /** 作者信息 */
  author: CommentAuthor;
  /** 已渲染内容（库不解析 Markdown） */
  content: ReactNode;
  /** 已格式化时间 */
  time?: string;
  /** 回复对象：存在时在昵称行末渲染「回复 @name」 */
  replyTo?: { name: string };
  /** 审核状态 */
  status?: "approved" | "pending" | "rejected";
  /** 该条的操作区，优先于 renderActions */
  actions?: ReactNode;
}

/** 评论列表属性 */
export interface CommentListProps extends Omit<HTMLAttributes<HTMLOListElement>, "children"> {
  /** 扁平化评论，顺序即渲染顺序 */
  items?: CommentItem[];
  /** 博客侧字段名，等价于 `items`；同时传入时 `items` 优先 */
  comments?: CommentItem[];
  /** 以下字段由博客调用方传入，库本身不消费，仅接收以避免宿主调用报错 */
  config?: Record<string, unknown>;
  /** 当前登录用户 */
  currentUser?: { id?: string; name?: string } | null;
  /** 评论目标类型 */
  targetType?: string;
  /** 评论目标 id */
  targetId?: string;
  /** 日期格式 */
  dateFormat?: string;
  /** 排序方式 */
  sort?: string;
  /** 正在回复的评论 */
  replyTo?: unknown;
  /** 修改正在回复的评论 */
  setReplyTo?: (value: unknown) => void;
  /** 提交成功后的回调 */
  onSubmitted?: () => void;
  /** 自定义作者行（覆盖默认头像 + 名称 + 徽标） */
  renderAuthor?: (item: CommentItem) => ReactNode;
  /** 操作区（回复 / 举报 / 删除） */
  renderActions?: (item: CommentItem) => ReactNode;
  /** 首屏骨架（3 条） */
  loading?: boolean;
  /** 空态，默认 EmptyState inline */
  empty?: ReactNode;
  /** 是否还有下一页 */
  hasMore?: boolean;
  /** 正在加载下一页 */
  loadingMore?: boolean;
  /** 加载更多回调 */
  onLoadMore?: () => void;
  /** 加载更多文案，默认「加载更多」 */
  loadMoreLabel?: string;
  /** 间距档，默认 md */
  size?: "sm" | "md";
}

interface CommentRowProps {
  item: CommentItem;
  size: "sm" | "md";
  /** 根评论（40 头像）或平铺回复（28 头像） */
  variant: "root" | "reply";
  renderAuthor?: (item: CommentItem) => ReactNode;
  actions: ReactNode;
}

/**
 * 状态徽标：待审为琥珀色，未通过为灰底删除线。
 * @param props 语气与文案
 * @returns 徽标节点
 */
function CommentBadge({ tone, children }: { tone: "pending" | "rejected"; children: ReactNode }) {
  return (
    <span
      data-star-comment-list-badge=""
      role={tone === "pending" ? "note" : undefined}
      className={cn(
        "inline-flex items-center rounded-[var(--star-radius-xs)] px-1.5 py-0.5 text-(length:--star-text-2xs) font-medium leading-none",
        tone === "pending"
          ? "bg-[var(--star-warning-soft)] text-[var(--star-warning)]"
          : "bg-[var(--star-surface-2)] text-[var(--star-fg-3)] line-through",
      )}
    >
      {children}
    </span>
  );
}

/**
 * 昵称行：名称 + 徽标 + 审核状态 + 行内「回复 @某人」。
 * @param props 评论与自定义作者渲染
 * @returns 昵称行
 */
function CommentHeadline({
  item,
  renderAuthor,
}: Pick<CommentRowProps, "item" | "renderAuthor">) {
  if (renderAuthor) return <>{renderAuthor(item)}</>;

  const name = item.author.href ? (
    <a
      href={item.author.href}
      className="min-w-0 truncate text-sm font-semibold text-[var(--star-primary)] underline-offset-2 hover:underline"
    >
      {item.author.name}
    </a>
  ) : (
    <span className="min-w-0 truncate text-sm font-semibold text-[var(--star-fg)]">
      {item.author.name}
    </span>
  );

  return (
    <div
      data-star-comment-list-meta=""
      className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-2"
    >
      {name}
      {item.author.badge}
      {item.status === "pending" ? <CommentBadge tone="pending">待审核</CommentBadge> : null}
      {item.status === "rejected" ? <CommentBadge tone="rejected">未通过</CommentBadge> : null}
      {item.replyTo ? (
        <span className="text-xs text-[var(--star-fg-3)]">
          回复{" "}
          <span className="font-medium text-[var(--star-primary)]">@{item.replyTo.name}</span>
        </span>
      ) : null}
    </div>
  );
}

/**
 * 单条评论：头像列 + 昵称行 + 时间行 + 正文 + 操作区。
 * @param props 评论、尺寸、形态与操作区
 * @returns 评论行
 */
function CommentRow({ item, size, variant, renderAuthor, actions }: CommentRowProps) {
  const avatarSize = variant === "reply" ? 28 : size === "sm" ? 32 : 40;

  return (
    <div className={cn("flex min-w-0 items-start", variant === "reply" ? "gap-2.5" : "gap-3")}>
      {renderAuthor ? null : (
        <Avatar
          size={avatarSize}
          src={item.author.avatar}
          alt={item.author.name}
          className="shrink-0 border border-[var(--star-border)]"
        >
          {item.author.name.slice(0, 1)}
        </Avatar>
      )}

      <div className="min-w-0 flex-1">
        <CommentHeadline item={item} renderAuthor={renderAuthor} />

        {item.time ? (
          <span
            data-star-comment-list-time=""
            className="mt-px block text-xs tabular-nums text-[var(--star-fg-3)]"
          >
            {item.time}
          </span>
        ) : null}

        <div
          data-star-comment-list-content=""
          className={cn(
            "mt-1 whitespace-pre-wrap break-words text-[var(--star-fg)]",
            size === "sm" ? "text-xs leading-6" : "text-sm leading-7",
          )}
        >
          {item.content}
        </div>

        {actions ? (
          <div
            data-star-comment-list-actions=""
            className="mt-1.5 flex flex-wrap items-center gap-1.5"
          >
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * 评论列表
 * `depth === 0` 起卡片，`rootId` 相同的子孙按数组顺序平铺在同一张卡内；
 * 找不到根卡的孤儿按根评论单独成卡，`depth` 跳跃不会报错。
 * @param props 扁平评论、渲染槽、加载态与分页回调
 * @returns 评论列表
 */
export function CommentList({
  items,
  comments,
  config,
  currentUser,
  targetType,
  targetId,
  dateFormat,
  sort,
  replyTo,
  setReplyTo,
  onSubmitted,
  renderAuthor,
  renderActions,
  loading = false,
  empty,
  hasMore = false,
  loadingMore = false,
  onLoadMore,
  loadMoreLabel = "加载更多",
  size = "md",
  className,
  ...props
}: CommentListProps) {
  void config;
  void currentUser;
  void targetType;
  void targetId;
  void dateFormat;
  void sort;
  void replyTo;
  void setReplyTo;
  void onSubmitted;
  const resolvedItems = items ?? comments ?? [];
  const roots = resolvedItems.filter((item) => item.depth === 0);
  const rootIds = new Set(roots.map((root) => root.id));
  const groups = roots.map((root) => ({
    root,
    replies: resolvedItems.filter((item) => item.depth > 0 && item.rootId === root.id),
  }));
  // 根评论还没到（乱序输入）时，先自成一张卡，等下一轮数据到齐再归组
  const orphans = resolvedItems.filter((item) => item.depth > 0 && !rootIds.has(item.rootId));

  function actionsOf(item: CommentItem): ReactNode {
    return item.actions ?? renderActions?.(item);
  }

  const listClassName = cn("flex flex-col gap-4", className);

  if (loading) {
    return (
      <ol data-star-comment-list="" aria-label="评论列表" aria-busy="true" className={listClassName}>
        {[0, 1, 2].map((index) => (
          <li
            key={index}
            className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4"
          >
            <div className="flex gap-3">
              <Skeleton variant="circular" width={40} height={40} />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton variant="text" width="30%" />
                <Skeleton variant="text" width="85%" />
                <Skeleton variant="text" width="60%" />
              </div>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (resolvedItems.length === 0) {
    return (
      <div data-star-comment-list="" className={listClassName}>
        {empty ?? (
          <EmptyState variant="inline" size="sm" title="还没有评论" description="写下第一条留言，参与讨论。" />
        )}
      </div>
    );
  }

  return (
    <ol data-star-comment-list="" aria-label="评论列表" className={listClassName} {...props}>
      {groups.map(({ root, replies }) => (
        <li
          key={root.id}
          data-star-comment-list-item=""
          data-depth={root.depth}
          data-status={root.status ?? "approved"}
          className={cn(root.status === "pending" && "opacity-70")}
        >
          <Card variant="default" size={size} className="min-w-0 p-4">
            <CommentRow
              item={root}
              size={size}
              variant="root"
              renderAuthor={renderAuthor}
              actions={actionsOf(root)}
            />

            {replies.length ? (
              <ol
                data-star-comment-list-replies=""
                className="mt-3.5 flex flex-col gap-3.5 border-t border-dashed border-[var(--star-border)] pt-3.5"
              >
                {replies.map((reply) => (
                  <li
                    key={reply.id}
                    data-star-comment-list-reply=""
                    data-depth={reply.depth}
                    data-status={reply.status ?? "approved"}
                    className={cn(
                      "pl-[52px]",
                      reply.status === "pending" && "opacity-70",
                    )}
                  >
                    <CommentRow
                      item={reply}
                      size={size}
                      variant="reply"
                      renderAuthor={renderAuthor}
                      actions={actionsOf(reply)}
                    />
                  </li>
                ))}
              </ol>
            ) : null}
          </Card>
        </li>
      ))}

      {orphans.map((item) => (
        <li
          key={item.id}
          data-star-comment-list-item=""
          data-depth={item.depth}
          data-status={item.status ?? "approved"}
          className={cn(item.status === "pending" && "opacity-70")}
        >
          <Card variant="default" size={size} className="min-w-0 p-4">
            <CommentRow
              item={item}
              size={size}
              variant="root"
              renderAuthor={renderAuthor}
              actions={actionsOf(item)}
            />
          </Card>
        </li>
      ))}

      {hasMore ? (
        <li className="list-none">
          <Button
            type="default"
            block
            disabled={loadingMore}
            aria-busy={loadingMore || undefined}
            onClick={onLoadMore}
            className="min-h-11"
          >
            {loadMoreLabel}
          </Button>
        </li>
      ) : null}
    </ol>
  );
}

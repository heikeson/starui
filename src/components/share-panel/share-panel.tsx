/**
 * @file 分享面板
 * @description 对齐站点实现的分享弹层：无遮罩、portal 到 body、桌面居中双栏（左海报 / 右内容）、
 *              窄屏贴底；链接行点击复制、渠道整宽彩色按钮、下载区放在右栏。
 *              具体渠道协议、二维码与海报生成都留在宿主，用 `poster` / `extra` 槽塞进来。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 23:10 按站点实现改为无遮罩 portal 面板，新增 poster 槽与整宽渠道按钮
 */
"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { CloseGlyph } from "../icon/glyphs";

/** 分享渠道 */
export interface ShareChannel {
  /** 唯一键 */
  key: string;
  /** 渠道名，同时作为可访问名称 */
  label: string;
  /** 渠道图标 */
  icon: ReactNode;
  /** 有地址时渲染真链接（新窗口打开） */
  href?: string;
  /** 无地址时渲染按钮 */
  onClick?: () => void;
  /** 品牌色底；不传时用中性表面 */
  color?: string;
  /** 品牌色底上的文字色；不传时用 --star-on-brand */
  textColor?: string;
  /** 禁用：跳过键盘焦点并阻止点击 */
  disabled?: boolean;
  /** 悬停补充说明 */
  hint?: string;
}

/** 分享面板属性 */
export interface SharePanelProps {
  /** 受控展开态 */
  open?: boolean;
  /** 非受控初始态 */
  defaultOpen?: boolean;
  /** 展开态变化回调 */
  onOpenChange?: (open: boolean) => void;
  /** 面板标题，默认「分享海报」 */
  title?: string;
  /** 标题下方一句说明 */
  description?: string;
  /** 被分享链接：点击整行复制，不弹软键盘 */
  link?: string;
  /** 复制回调；不传时内部用 navigator.clipboard */
  onCopy?: () => void;
  /** 链接框上方标签，默认「点击复制链接：」 */
  linkLabel?: string;
  /** 复制成功文案，默认「已复制」 */
  copiedLabel?: string;
  /** 渠道列表（纵向整宽按钮） */
  channels?: ShareChannel[];
  /** 渠道区上方标签，默认「分享到：」 */
  channelsLabel?: string;
  /** 左栏槽位：海报预览（桌面双栏，窄屏堆叠在上） */
  poster?: ReactNode;
  /** 右栏扩展槽：下载按钮、二维码等，位于渠道下方 */
  extra?: ReactNode;
  /** 面板底部固定操作区 */
  footer?: ReactNode;
  /** 桌面最大宽度档位，默认 md（48rem） */
  size?: "sm" | "md" | "lg";
  /** Esc 关闭，默认 true */
  closeOnEscape?: boolean;
  /** 关闭后把焦点归还触发元素，默认 true */
  restoreFocus?: boolean;
  /** 面板根节点额外类名 */
  className?: string;
}

/** 桌面最大宽度 */
const SIZE_CLASS: Record<"sm" | "md" | "lg", string> = {
  sm: "lg:max-w-2xl",
  md: "lg:max-w-3xl",
  lg: "lg:max-w-5xl",
};

/** 渠道按钮：整宽、44px 高，品牌色由渠道数据给出 */
const CHANNEL_CLASS = cn(
  "flex min-h-11 w-full items-center justify-center gap-2 rounded-[var(--star-radius-sm)] px-4 py-3",
  "text-sm font-medium transition-opacity",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
);

/** 链接图标 */
function LinkGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4 shrink-0"
    >
      <path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1" />
      <path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1" />
    </svg>
  );
}

/** 复制成功图标 */
function CheckGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4 shrink-0"
    >
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  );
}

interface ChannelItemProps {
  channel: ShareChannel;
}

/**
 * 单个渠道：整宽按钮，有 href 走链接，否则走按钮；禁用项跳过 Tab 顺序。
 * @param props 渠道数据
 * @returns 渠道节点
 */
function ChannelItem({ channel }: ChannelItemProps) {
  const content = (
    <>
      <span aria-hidden="true" className="inline-flex size-4 shrink-0 items-center justify-center">
        {channel.icon}
      </span>
      <span className="min-w-0 truncate">{channel.label}</span>
    </>
  );

  const style = channel.color
    ? { backgroundColor: channel.color, color: channel.textColor ?? "var(--star-on-brand)" }
    : undefined;

  const className = cn(
    CHANNEL_CLASS,
    channel.disabled && "cursor-not-allowed opacity-45",
    !channel.color &&
      !channel.disabled &&
      "bg-[var(--star-surface-2)] text-[var(--star-fg)] hover:bg-[var(--star-surface-3)]",
    channel.color && !channel.disabled && "hover:opacity-90",
  );

  if (channel.href) {
    return (
      <a
        data-star-share-panel-channel=""
        data-key={channel.key}
        data-disabled={String(Boolean(channel.disabled))}
        href={channel.disabled ? undefined : channel.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={channel.disabled || undefined}
        aria-label={channel.label}
        title={channel.hint}
        tabIndex={channel.disabled ? -1 : undefined}
        style={style}
        onClick={(event) => {
          if (channel.disabled) event.preventDefault();
        }}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      data-star-share-panel-channel=""
      data-key={channel.key}
      data-disabled={String(Boolean(channel.disabled))}
      disabled={channel.disabled}
      aria-label={channel.label}
      title={channel.hint}
      tabIndex={channel.disabled ? -1 : undefined}
      style={style}
      onClick={channel.onClick}
      className={className}
    >
      {content}
    </button>
  );
}

/**
 * 分享面板
 * 无遮罩：容器只负责定位且不接收指针事件，背景页面仍可滚动与交互；
 * Esc、点面板外、关闭按钮三路可关，打开聚焦面板、关闭归还焦点。
 * @param props 展开态、标题、链接、渠道、海报与扩展槽
 * @returns 分享面板
 */
export function SharePanel({
  open,
  defaultOpen = false,
  onOpenChange,
  title = "分享海报",
  description,
  link,
  onCopy,
  linkLabel = "点击复制链接：",
  copiedLabel = "已复制",
  channels = [],
  channelsLabel = "分享到：",
  poster,
  extra,
  footer,
  size = "md",
  closeOnEscape = true,
  restoreFocus = true,
  className,
}: SharePanelProps) {
  const [isOpen, setIsOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreTargetRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const baseId = useId();
  const titleId = `${baseId}-share-title`;
  const [copied, setCopied] = useState(false);

  useEffect(
    () => () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    },
    [],
  );

  // 打开：记录触发元素、把焦点收进面板；Esc / 点面板外关闭；关闭时归还焦点
  useEffect(() => {
    if (!isOpen) return;
    restoreTargetRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    panelRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (!closeOnEscape || event.key !== "Escape") return;
      event.preventDefault();
      setIsOpen(false);
    }

    function handlePointerDown(event: PointerEvent) {
      const panel = panelRef.current;
      if (panel && event.target instanceof Node && panel.contains(event.target)) return;
      setIsOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      if (restoreFocus) restoreTargetRef.current?.focus?.();
    };
  }, [isOpen, closeOnEscape, restoreFocus, setIsOpen]);

  /** 复制链接：优先走宿主回调，否则写剪贴板 */
  async function handleCopy() {
    if (onCopy) {
      onCopy();
    } else {
      try {
        if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
        await navigator.clipboard.writeText(link ?? "");
      } catch {
        return;
      }
    }

    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      copyTimerRef.current = null;
      setCopied(false);
    }, 1600);
  }

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div className="pointer-events-none fixed inset-0 z-[var(--star-z-overlay)] flex items-end justify-center lg:items-center lg:p-6">
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-labelledby={titleId}
        data-star-share-panel=""
        data-state="open"
        data-size={size}
        className={cn(
          "pointer-events-auto flex max-h-[85dvh] w-full flex-col overflow-hidden outline-none",
          "rounded-t-[var(--star-radius-lg)] border-t border-[var(--star-border)] bg-[var(--star-surface)]",
          "shadow-[var(--star-shadow-float)]",
          "lg:rounded-[var(--star-radius-lg)] lg:border",
          SIZE_CLASS[size],
          className,
        )}
      >
        <header className="flex shrink-0 items-start justify-between gap-3 px-5 pt-5 lg:px-6 lg:pt-6">
          <div className="min-w-0">
            <h2 id={titleId} className="text-base font-semibold text-[var(--star-fg)]">
              {title}
            </h2>
            {description ? (
              <p className="mt-1 text-sm text-[var(--star-fg-2)]">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            aria-label="关闭分享面板"
            onClick={() => setIsOpen(false)}
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-full",
              "text-[var(--star-fg-3)] transition-colors",
              "hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
            )}
          >
            <CloseGlyph className="size-5" />
          </button>
        </header>

        <div
          data-star-share-panel-body=""
          data-star-scroll=""
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 [scrollbar-gutter:stable] lg:px-6 lg:pb-6"
        >
          <div className={cn("lg:grid lg:gap-6", poster ? "lg:grid-cols-2" : "lg:grid-cols-1")}>
            {poster ? (
              <div data-star-share-panel-poster="" className="min-w-0">
                {poster}
              </div>
            ) : null}

            <div className={cn("flex min-w-0 flex-col gap-4", poster && "mt-5 lg:mt-0")}>
              {link ? (
                <div data-star-share-panel-link="" className="flex flex-col gap-1.5">
                  <span className="text-xs text-[var(--star-fg-3)]">{linkLabel}</span>
                  <button
                    type="button"
                    onClick={() => void handleCopy()}
                    aria-label={copied ? copiedLabel : `${linkLabel}${link}`}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-2 rounded-[var(--star-radius-sm)] px-3 py-2.5 text-left",
                      "border border-[var(--star-border)] bg-[var(--star-surface-2)] text-base lg:text-sm",
                      "transition-colors hover:border-[var(--star-primary)]/40 hover:bg-[var(--star-surface-3)]",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                    )}
                  >
                    <span
                      className={copied ? "text-[var(--star-primary)]" : "text-[var(--star-fg-3)]"}
                    >
                      {copied ? <CheckGlyph /> : <LinkGlyph />}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{copied ? copiedLabel : link}</span>
                  </button>
                  <span role="status" className="sr-only">
                    {copied ? `${linkLabel}${copiedLabel}` : ""}
                  </span>
                </div>
              ) : null}

              {channels.length ? (
                <div data-star-share-panel-channels="" className="flex flex-col gap-2">
                  <span className="text-xs text-[var(--star-fg-3)]">{channelsLabel}</span>
                  <div role="group" aria-label="分享渠道" className="flex flex-col gap-2.5">
                    {channels.map((channel) => (
                      <ChannelItem key={channel.key} channel={channel} />
                    ))}
                  </div>
                </div>
              ) : null}

              {extra ? (
                <div data-star-share-panel-extra="" className="min-w-0">
                  {extra}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {footer ? (
          <footer className="flex shrink-0 items-center justify-end gap-2 border-t border-[var(--star-border)] px-5 py-3 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:px-6">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}

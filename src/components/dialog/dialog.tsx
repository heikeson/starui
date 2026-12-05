"use client";

import {
  useEffect,
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useControllableState, useDragDismiss } from "../../hooks";
import { cn } from "../../lib/cn";
import { dragTransform } from "../../lib/drag";

/** 退场动画时长（毫秒），与 base.css 的 star-dialog-out / sheet-out 一致（--star-duration-instant） */
const EXIT_MS = 90;

/** 弹层属性 */
export interface DialogProps {
  /** 受控展开态 */
  open?: boolean;
  /** 非受控初始态 */
  defaultOpen?: boolean;
  /** 展开态变化回调（含 Esc 关闭） */
  onOpenChange?: (open: boolean) => void;
  /** 标题：必填，保证弹层有可访问名称 */
  title: string;
  /** 描述 */
  description?: string;
  /** 右上角内置关闭按钮，默认 true */
  showClose?: boolean;
  /** 固定底部操作区；长内容滚动时按钮不会被滚走 */
  footer?: ReactNode;
  /** 点击遮罩是否关闭，默认 true */
  closeOnBackdrop?: boolean;
  /** 遮罩是否带景深模糊，默认 true */
  depth?: boolean;
  /** 窄屏是否允许下拉收起，默认 true（桌面居中形态不显示手柄，自然不触发） */
  dragToClose?: boolean;
  /** 下拉收起阈值（px），默认 96 */
  dragThreshold?: number;
  /** 是否播放入场 / 退场动画，默认 true */
  animated?: boolean;
  /** 内容 */
  children?: ReactNode;
  /** 面板额外类名 */
  className?: string;
}

/**
 * 弹层
 * 用原生 <dialog> + showModal：焦点陷阱、Esc 关闭、遮罩都由浏览器负责，不引第三方依赖。
 * 结构分三段：固定头部（标题 / 描述 / 关闭）、可滚动正文、固定底部操作区。
 * 关闭时先播退场动画再真正 close()，这样遮罩与面板能一起淡出。
 * 窄屏下贴底呈现（等同于底部抽屉），入场从下方滑上来。
 * @param props 展开态、标题、描述、底部操作与动画开关
 * @returns 弹层元素
 */
export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  title,
  description,
  showClose = true,
  footer,
  closeOnBackdrop = true,
  depth = true,
  dragToClose = true,
  dragThreshold = 96,
  animated = true,
  children,
  className,
}: DialogProps) {
  const [isOpen, setIsOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const ref = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;

  const {
    offset,
    dragging,
    handlers,
    consumeSkipExit,
    reset: resetDrag,
  } = useDragDismiss({
    side: "bottom",
    enabled: dragToClose,
    threshold: dragThreshold,
    onDismiss: () => setIsOpen(false),
  });

  // 同步外部状态与原生 dialog 的 open 状态；关闭时等退场动画结束
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (isOpen) {
      if (!el.open) el.showModal();
      // 重新打开时回到顶部，避免上次的滚动位置残留（用 scrollTop，jsdom 没有 scrollTo）
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
      return;
    }

    resetDrag();
    if (!el.open) return;
    if (!animated || consumeSkipExit()) {
      el.close();
      return;
    }

    const timer = window.setTimeout(() => el.close(), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [isOpen, animated, resetDrag, consumeSkipExit]);

  // Esc / 浏览器主动关闭时回写状态
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function handleClose() {
      setIsOpen(false);
    }
    el.addEventListener("close", handleClose);
    return () => el.removeEventListener("close", handleClose);
  }, [setIsOpen]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      data-star-dialog=""
      data-star-motion=""
      data-state={isOpen ? "open" : "closed"}
      data-animated={String(animated)}
      data-depth={String(depth)}
      data-dragging={String(dragging)}
      style={
        offset > 0 || dragging
          ? {
              transform: dragTransform("bottom", offset),
              transition: dragging ? "none" : "transform 200ms var(--star-ease-out)",
            }
          : undefined
      }
      onCancel={(event) => {
        event.preventDefault();
        setIsOpen(false);
      }}
      onClick={(event) => {
        if (!closeOnBackdrop) return;
        if (event.target === ref.current) setIsOpen(false);
      }}
      className={cn(
        "m-auto w-[min(92vw,32rem)] max-h-[85vh] overflow-hidden rounded-[var(--star-radius-lg)]",
        "border border-[var(--star-border)] bg-[var(--star-surface)] p-0 text-[var(--star-fg)]",
        "shadow-[var(--star-shadow-pop)] backdrop:bg-black/45",
        // 窄屏贴底：更像抽屉，拇指区可达
        "max-sm:mb-0 max-sm:mt-auto max-sm:w-full max-sm:max-w-none max-sm:max-h-[92dvh] max-sm:rounded-b-none",
        className,
      )}
    >
      <div className="flex max-h-[inherit] flex-col">
        {/* 只在窄屏（贴底形态）显示拖拽手柄，桌面居中弹窗不出现 */}
        {dragToClose ? (
          <div
            data-star-dialog-grabber=""
            aria-hidden="true"
            {...handlers}
            className="hidden h-6 shrink-0 cursor-grab touch-none items-center justify-center active:cursor-grabbing max-sm:flex"
          >
            <span className="h-1 w-10 rounded-full bg-[var(--star-border-strong)]" />
          </div>
        ) : null}

        <header className="relative shrink-0 border-b border-[var(--star-border)] px-5 py-4 pr-14">
          <DialogTitle id={titleId}>{title}</DialogTitle>
          {description ? (
            <DialogDescription id={descriptionId} className="mt-1">
              {description}
            </DialogDescription>
          ) : null}

          {showClose ? (
            <button
              type="button"
              aria-label="关闭"
              data-star-dialog-close=""
              onClick={() => setIsOpen(false)}
              className={cn(
                "absolute right-3 top-3 inline-flex size-8 touch-manipulation items-center justify-center rounded-[var(--star-radius-sm)]",
                // 窄屏放大到 40px，符合手指命中区
                "max-sm:right-2 max-sm:top-2 max-sm:size-10",
                "text-[var(--star-fg-3)] transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
                "hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
              )}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
                className="size-4"
              >
                <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          ) : null}
        </header>

        <div
          ref={bodyRef}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 max-sm:pb-[calc(1rem+env(safe-area-inset-bottom))]"
          data-star-motion=""
        >
          {children}
        </div>

        {footer ? (
          <footer className="flex shrink-0 items-center justify-end gap-2 border-t border-[var(--star-border)] px-5 py-3 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
            {footer}
          </footer>
        ) : null}
      </div>
    </dialog>
  );
}

/**
 * 弹层标题
 * @param props 原生 h2 属性
 * @returns 标题元素
 */
export function DialogTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-base font-semibold", className)} {...props} />;
}

/**
 * 弹层描述
 * @param props 原生 p 属性
 * @returns 描述元素
 */
export function DialogDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-[var(--star-fg-2)]", className)} {...props} />;
}

/**
 * 关闭按钮：放在 footer 或 children 里，通过 onClick 由使用方控制
 * @param props 原生按钮属性
 * @returns 关闭按钮
 */
export function DialogClose({
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-[var(--star-radius-sm)]",
        "bg-[var(--star-surface-2)] px-4 text-sm font-medium text-[var(--star-fg)]",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "hover:bg-[var(--star-surface-3)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        className,
      )}
      {...props}
    />
  );
}

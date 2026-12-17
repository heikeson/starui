"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useControllableState, useDragDismiss, useVisualViewportFit } from "../../hooks";
import { cn } from "../../lib/cn";
import { isCustomSize } from "../../lib/control-size";
import { dragTransform } from "../../lib/drag";
import { DURATION, EXIT_MARGIN } from "../../lib/motion";
import { CloseGlyph } from "../icon/glyphs";
import { PortalContainerProvider } from "../portal";

/**
 * 退场动画时长 + 一帧余量：CSS 是 `--star-duration-fast`（120ms），
 * 定时器正好等 120ms 时，动画帧与计时器可能差半帧，收尾会被切掉。
 */
const EXIT_MS = DURATION.fast + EXIT_MARGIN;

/** 面板尺寸：预设档位或任意 px 宽度（仍受 92vw 限制） */
export type DialogSize = "sm" | "md" | "lg" | "full" | number;

/** 弹层属性 */
export interface DialogProps {
  /** 受控展开态 */
  open?: boolean;
  /** 非受控初始态 */
  defaultOpen?: boolean;
  /** 展开态变化回调（含 Esc 关闭） */
  onOpenChange?: (open: boolean) => void;
  /** 标题：保证弹层有可访问名称；不传时头区不渲染，须以 `ariaLabel` 兜底 */
  title?: string;
  /** 描述 */
  description?: string;
  /** 右上角内置关闭按钮，默认 true */
  showClose?: boolean;
  /** 固定底部操作区；长内容滚动时按钮不会被滚走 */
  footer?: ReactNode;
  /** 点击遮罩是否关闭，默认 true */
  closeOnBackdrop?: boolean;
  /** 是否允许 Esc 关闭，默认 true；关闭时 Esc 不触发任何动作 */
  closeOnEscape?: boolean;
  /** 窄屏是否允许下拉收起，默认 true（桌面居中形态不显示手柄，自然不触发） */
  dragToClose?: boolean;
  /** 下拉收起阈值（px），默认 96 */
  dragThreshold?: number;
  /** 是否播放入场 / 退场动画，默认 true */
  animated?: boolean;
  /** 无标题时的可访问名称；标题走 `title` 时不生效 */
  ariaLabel?: string;
  /** 内容 */
  children?: ReactNode;
  /** 面板尺寸：预设档位或任意 px 宽度，默认 md */
  size?: DialogSize;
  /** 语义语气 */
  tone?: "default" | "danger";
  /** ARIA 角色，默认 dialog；不可逆确认用 alertdialog 让读屏强提醒 */
  role?: "dialog" | "alertdialog";
  /** 垂直居中，默认 true；false 时靠上 */
  centered?: boolean;
  /** 面板额外类名 */
  className?: string;
}

/**
 * 弹层
 * 用原生 `<dialog>` + showModal 获得焦点陷阱、Esc 与 top layer；但 dialog 本身只当全屏容器，
 * 不做任何动画——动画分别落在「遮罩层」与「内部面板」上：
 * 遮罩只压暗（无模糊、无渐变、无页面位移），面板只做 `translateY + opacity`，
 * 全部走合成层，不会因为 top layer 的位置计算或滤镜重算而抖动。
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
  closeOnEscape = true,
  dragToClose = true,
  dragThreshold = 96,
  animated = true,
  ariaLabel,
  size = "md",
  tone = "default",
  role = "dialog",
  centered = true,
  children,
  className,
}: DialogProps) {
  const [isOpen, setIsOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const ref = useRef<HTMLDialogElement>(null);
  const [portalHost, setPortalHost] = useState<HTMLDialogElement | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const setDialogRef = useCallback((node: HTMLDialogElement | null) => {
    ref.current = node;
    setPortalHost(node);
  }, []);
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;

  const { offset, dragging, dragged, handlers, consumeSkipExit, reset } = useDragDismiss({
    side: "bottom",
    enabled: dragToClose,
    threshold: dragThreshold,
    onDismiss: () => setIsOpen(false),
  });

  // 软键盘适配：展开期间把容器的可视视口高度与上偏移写进 --star-vvh / --star-vvt
  useVisualViewportFit(ref, isOpen);

  // 同步外部状态与原生 dialog 的 open 状态；关闭时等退场动画结束
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (isOpen) {
      if (!el.open) el.showModal();
      // 重新打开时回到顶部（用 scrollTop，jsdom 没有 scrollTo）
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
      return;
    }

    reset();
    if (!el.open) return;
    if (!animated || consumeSkipExit()) {
      el.close();
      return;
    }

    const timer = window.setTimeout(() => el.close(), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [isOpen, animated, reset, consumeSkipExit]);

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

  // 拖拽过就保留内联 transform：否则松手后 CSS 入场动画会重新挂上，从头重播
  const dragStyle = dragged
    ? {
        transform: dragTransform("bottom", offset),
        transition: dragging || !animated
          ? "none"
          : "transform var(--star-duration-fast) var(--star-ease-out)",
      }
    : null;

  return (
    <dialog
      ref={setDialogRef}
      role={role}
      aria-labelledby={title ? titleId : undefined}
      aria-label={!title && ariaLabel ? ariaLabel : undefined}
      aria-describedby={description ? descriptionId : undefined}
      data-star-dialog=""
      data-star-motion=""
      data-state={isOpen ? "open" : "closed"}
      data-animated={String(animated)}
      data-dragging={String(dragging)}
      data-dragged={String(dragged)}
      data-size={String(size)}
      data-tone={tone}
      data-centered={String(centered)}
      onCancel={(event) => {
        event.preventDefault();
        if (closeOnEscape) setIsOpen(false);
      }}
      className={cn(
        "m-0 grid h-[var(--star-vvh,100dvh)] max-h-none w-screen max-w-none overflow-hidden",
        "mt-[var(--star-vvt,0px)]",
        centered ? "place-items-center" : "place-items-start justify-items-center pt-12 max-sm:items-end max-sm:pt-0",
        "border-0 bg-transparent p-0 backdrop:bg-transparent",
        "max-sm:items-end max-sm:justify-items-center",
      )}
    >
      <PortalContainerProvider container={portalHost}>
      <div
        data-star-mask=""
        data-star-motion=""
        data-visible={String(true)}
        aria-hidden="true"
        onClick={() => {
          if (closeOnBackdrop) setIsOpen(false);
        }}
        className="z-0"
      />

      <div
        data-star-dialog-panel=""
        data-star-motion=""
        style={
          {
            ...(isCustomSize(size) ? { "--star-dialog-width": `min(92vw, ${size}px)` } : {}),
            ...dragStyle,
          } as CSSProperties
        }
        className={cn(
          "relative z-10 flex max-h-[min(85vh,var(--star-vvh,85vh))] flex-col overflow-hidden",
          isCustomSize(size) && "w-[var(--star-dialog-width)]",
          size === "sm" && "w-[min(92vw,24rem)]",
          size === "md" && "w-[min(92vw,32rem)]",
          size === "lg" && "w-[min(92vw,48rem)]",
          size === "full" &&
            "h-[min(92vh,var(--star-vvh,92vh))] w-[min(96vw,80rem)] max-h-[min(92vh,var(--star-vvh,92vh))]",
          "rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)]",
          "text-[var(--star-fg)] shadow-[var(--star-shadow-float)]",
          "max-sm:max-h-[min(92dvh,var(--star-vvh,92dvh))] max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none",
          tone === "danger" && "border-[var(--star-danger)]",
          className,
        )}
      >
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

        {title || description || showClose ? (
          <header
            data-star-dialog-header=""
            className="relative shrink-0 border-b border-[var(--star-border)] px-5 py-4 pr-14"
          >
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
                "text-[var(--star-fg-3)] transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
                "hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                "max-sm:right-2 max-sm:top-2 max-sm:size-10",
              )}
            >
              <CloseGlyph className="size-4" />
            </button>
          ) : null}
          </header>
        ) : null}

        {children != null ? (
          <div
            ref={bodyRef}
            data-star-motion=""
            data-star-scroll=""
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 [scrollbar-gutter:stable] max-sm:pb-[calc(1rem+env(safe-area-inset-bottom))]"
          >
            {children}
          </div>
        ) : null}

        {footer ? (
          <footer
            data-star-dialog-footer=""
            className="flex shrink-0 items-center justify-end gap-2 border-t border-[var(--star-border)] px-5 py-3 max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
          >
            {footer}
          </footer>
        ) : null}
      </div>
      </PortalContainerProvider>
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
        "inline-flex h-[var(--star-control-h-md)] items-center justify-center rounded-[var(--star-radius-sm)]",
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

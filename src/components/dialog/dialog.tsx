"use client";

import {
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";

/** 退场动画时长（毫秒），需与 base.css 里的 star-dialog-out 对齐 */
const EXIT_MS = 200;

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
  /** 点击遮罩是否关闭，默认 true */
  closeOnBackdrop?: boolean;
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
 * 关闭时先播退场动画再真正 close()，这样遮罩与面板能一起淡出。
 * @param props 展开态、标题、内容与动画开关
 * @returns 弹层元素
 */
export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  title,
  description,
  closeOnBackdrop = true,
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

  // 同步外部状态与原生 dialog 的 open 状态；关闭时等退场动画结束
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (isOpen) {
      if (!el.open) el.showModal();
      return;
    }

    if (!el.open) return;
    if (!animated) {
      el.close();
      return;
    }

    const timer = window.setTimeout(() => el.close(), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [isOpen, animated]);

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
      data-star-dialog=""
      data-star-motion=""
      data-state={isOpen ? "open" : "closed"}
      data-animated={String(animated)}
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
        "shadow-[var(--star-shadow-pop)] backdrop:bg-black/45 backdrop:backdrop-blur-[2px]",
        className,
      )}
    >
      <div className="flex max-h-[85vh] flex-col gap-2 overflow-y-auto overscroll-contain p-5">
        <DialogTitle>{title}</DialogTitle>
        {description ? <DialogDescription>{description}</DialogDescription> : null}
        {children}
      </div>
    </dialog>
  );
}

/**
 * 弹层标题
 * @param props 原生 h2 属性
 * @returns 标题元素
 */
export function DialogTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-base font-semibold", className)} {...props} />;
}

/**
 * 弹层描述
 * @param props 原生 p 属性
 * @returns 描述元素
 */
export function DialogDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-[var(--star-fg-2)]", className)} {...props} />;
}

/**
 * 关闭按钮：需放在 Dialog 的 children 里，通过 onClick 由使用方控制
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

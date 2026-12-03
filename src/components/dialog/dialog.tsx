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
  /** 内容 */
  children?: ReactNode;
  /** 面板额外类名 */
  className?: string;
}

/**
 * 弹层
 * 用原生 <dialog> + showModal：焦点陷阱、Esc 关闭、遮罩都由浏览器负责，不引第三方依赖。
 * @param props 展开态、标题、内容
 * @returns 弹层元素
 */
export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  title,
  description,
  closeOnBackdrop = true,
  children,
  className,
}: DialogProps) {
  const [isOpen, setIsOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const ref = useRef<HTMLDialogElement>(null);

  // 同步外部状态与原生 dialog 的 open 状态；忽略重复调用
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (isOpen && !el.open) el.showModal();
    else if (!isOpen && el.open) el.close();
  }, [isOpen]);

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
      onCancel={(event) => {
        event.preventDefault();
        setIsOpen(false);
      }}
      onClick={(event) => {
        if (!closeOnBackdrop) return;
        if (event.target === ref.current) setIsOpen(false);
      }}
      className={cn(
        "m-auto w-[min(92vw,32rem)] rounded-[var(--star-radius-lg)] border border-[var(--star-border)]",
        "bg-[var(--star-surface)] p-0 text-[var(--star-fg)] shadow-[var(--star-shadow-pop)]",
        "backdrop:bg-black/50",
        className,
      )}
      data-star-motion=""
    >
      <div className="flex flex-col gap-2 p-5">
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
 * 关闭按钮：需放在 Dialog 的 children 里，通过 onClick 由使用方控制。
 * 只负责自身外观，外边距与排列交给使用方，避免放进横向操作区时上下错位。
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
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease)]",
        "hover:bg-[var(--star-surface-3)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        className,
      )}
      {...props}
    />
  );
}

"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  type MutableRefObject,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "../../lib/cn";

/** 多行输入属性 */
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** 校验失败态：描边转危险色并标记 aria-invalid */
  invalid?: boolean;
  /** 随内容自动撑高，默认 false */
  autoResize?: boolean;
}

/**
 * 多行输入
 * autoResize 开启时按内容调整高度（先归零再取 scrollHeight），不改动滚动位置。
 * @param props 校验态、自动撑高与原生 textarea 属性
 * @returns textarea 元素
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, invalid = false, autoResize = false, onChange, rows = 3, ...props },
  ref,
) {
  const innerRef = useRef<HTMLTextAreaElement | null>(null);

  function setRef(node: HTMLTextAreaElement | null) {
    innerRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as MutableRefObject<HTMLTextAreaElement | null>).current = node;
  }

  const resize = useCallback(() => {
    const element = innerRef.current;
    if (!element || !autoResize) return;
    element.style.height = "auto";
    element.style.height = `${element.scrollHeight}px`;
  }, [autoResize]);

  useEffect(() => {
    resize();
  }, [resize, props.value]);

  return (
    <textarea
      ref={setRef}
      rows={rows}
      aria-invalid={invalid || undefined}
      onChange={(event) => {
        onChange?.(event);
        resize();
      }}
      className={cn(
        "w-full rounded-[var(--star-radius-sm)] border bg-[var(--star-surface)] px-3 py-2 text-sm leading-relaxed max-sm:text-base",
        "text-[var(--star-fg)] placeholder:text-[var(--star-fg-3)]",
        "border-[var(--star-border-strong)]",
        "transition-[border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        "disabled:cursor-not-allowed disabled:opacity-60",
        autoResize && "resize-none overflow-hidden",
        invalid && "border-[var(--star-danger)] focus-visible:ring-[var(--star-danger-ring)]",
        className,
      )}
      {...props}
    />
  );
});

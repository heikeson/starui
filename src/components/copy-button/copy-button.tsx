"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Button, type ButtonProps } from "../button";
import { cn } from "../../lib/cn";

/** 复制状态 */
export type CopyState = "idle" | "copied" | "failed";

/** 复制按钮属性 */
export interface CopyButtonProps extends Omit<ButtonProps, "children"> {
  /** 要写入剪贴板的文本 */
  text: string;
  /** 默认文案 */
  label?: string;
  /** 成功文案 */
  copiedLabel?: string;
  /** 失败文案 */
  failedLabel?: string;
  /** 成功态保留毫秒数，默认 1600 */
  resetAfter?: number;
  /** 成功态保留毫秒数；优先于 resetAfter */
  duration?: number;
  /** 紧凑模式：去掉最小宽度，适合贴在代码行或工具栏里 */
  compact?: boolean;
}

/** 复制图标 */
function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className="size-3.5"
    >
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6.5A3.5 3.5 0 0 0 3 6.5v6A2.5 2.5 0 0 0 5.5 15" />
    </svg>
  );
}

/** 成功图标 */
function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className="size-3.5"
    >
      <path d="m4 12.5 5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 失败图标 */
function CrossIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className="size-3.5"
    >
      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 复制按钮
 * 成功后图标与文案切换并在 resetAfter 后复原；失败（浏览器不给剪贴板权限）单独提示。
 * @param props 待复制文本、三态文案与按钮属性
 * @returns 按钮元素
 */
export function CopyButton({
  text,
  label = "复制",
  copiedLabel = "已复制",
  failedLabel = "复制失败",
  resetAfter = 1600,
  duration,
  compact = false,
  variant = "secondary",
  size = "sm",
  className,
  onClick,
  ...props
}: CopyButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  async function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);

    let next: CopyState = "copied";
    try {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }

    setState(next);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setState("idle");
    }, duration ?? resetAfter);
  }

  const currentLabel =
    state === "copied" ? copiedLabel : state === "failed" ? failedLabel : label;

  return (
    <Button
      {...props}
      data-star-copy-button=""
      variant={variant}
      size={size}
      aria-live="polite"
      onClick={(event) => {
        void handleClick(event);
      }}
      className={cn(
        compact ? "min-w-0 px-2" : "min-w-[6.5rem]",
        state === "copied" && "text-[var(--star-success)]",
        state === "failed" && "text-[var(--star-danger)]",
        className,
      )}
    >
      <span key={state} data-star-copy-icon="" data-star-motion="" className="inline-flex">
        {state === "copied" ? <CheckIcon /> : state === "failed" ? <CrossIcon /> : <CopyIcon />}
      </span>
      {currentLabel}
    </Button>
  );
}

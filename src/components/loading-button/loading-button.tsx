"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button, type ButtonProps } from "../button";
import { Spinner } from "../spinner";
import { cn } from "../../lib/cn";

/** 加载按钮属性 */
export interface LoadingButtonProps extends Omit<ButtonProps, "loading"> {
  /** 加载态 */
  loading?: boolean;
  /** 读屏播报的加载文案 */
  loadingLabel?: string;
  /** 加载态可见文案槽位 */
  loadingText?: ReactNode;
  /** 防闪烁延迟（毫秒），默认 0 */
  delay?: number;
}

/**
 * 加载按钮
 * 加载时把原文案改成不可见以占位，再叠一层转圈，因此宽度不跳、不挤压同行元素。
 * @param props 加载态、文案与原生按钮属性
 * @returns 按钮元素
 */
export function LoadingButton({
  loading = false,
  loadingLabel = "处理中",
  loadingText,
  delay = 0,
  disabled,
  children,
  className,
  ...props
}: LoadingButtonProps) {
  const [showLoading, setShowLoading] = useState(loading && delay === 0);

  useEffect(() => {
    if (!loading) {
      setShowLoading(false);
      return;
    }
    if (delay <= 0) {
      setShowLoading(true);
      return;
    }
    const timer = window.setTimeout(() => setShowLoading(true), delay);
    return () => window.clearTimeout(timer);
  }, [loading, delay]);

  return (
    <Button
      {...props}
      data-star-loading-button=""
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn("relative", className)}
    >
      <span className={cn("inline-flex items-center gap-2", showLoading && "invisible")}>
        {children}
      </span>
      {showLoading ? (
        <span className="absolute inset-0 inline-flex items-center justify-center gap-2">
          <Spinner size="sm" label={loadingLabel} />
          {loadingText ? <span>{loadingText}</span> : null}
        </span>
      ) : null}
    </Button>
  );
}

"use client";

import { Button, type ButtonProps } from "../button";
import { Spinner } from "../spinner";
import { cn } from "../../lib/cn";

/** 加载按钮属性 */
export interface LoadingButtonProps extends Omit<ButtonProps, "loading"> {
  /** 加载态 */
  loading?: boolean;
  /** 读屏播报的加载文案 */
  loadingLabel?: string;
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
  disabled,
  children,
  className,
  ...props
}: LoadingButtonProps) {
  return (
    <Button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn("relative", className)}
    >
      <span className={cn("inline-flex items-center gap-2", loading && "invisible")}>
        {children}
      </span>
      {loading ? (
        <span className="absolute inset-0 inline-flex items-center justify-center">
          <Spinner size="sm" label={loadingLabel} />
        </span>
      ) : null}
    </Button>
  );
}

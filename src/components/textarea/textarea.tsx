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
import { resolveControlRadius, type ControlRadius } from "../../lib/control-radius";
import { customSizeStyle } from "../../lib/control-size";

/** 多行输入尺寸 */
export type TextareaSize = "sm" | "md" | "lg";

/** 缩放方式 */
export type TextareaResize = "none" | "vertical" | "both";

/** 多行输入状态 */
export type TextareaStatus = "default" | "success" | "warning" | "error";

/** 多行输入属性 */
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** 校验失败态 */
  invalid?: boolean;
  /** 状态 */
  status?: TextareaStatus;
  /** 尺寸，默认 md；传数字按 px 最小高度自定义 */
  size?: TextareaSize | number;
  /** 缩放方式，默认 vertical */
  resize?: TextareaResize;
  /** 显示字数 */
  showCount?: boolean;
  /** 随内容自动撑高 */
  autoResize?: boolean;
  /** 圆角槽位：预设档位映射 --star-radius-*，或任意 CSS 长度；缺省随 --star-radius-sm */
  radius?: ControlRadius;
}

const SIZE_CLASS: Record<TextareaSize, string> = {
  sm: "min-h-20 px-2.5 py-1.5 text-xs",
  md: "min-h-24 px-3 py-2 text-sm",
  lg: "min-h-32 px-4 py-3 text-base",
};

const RESIZE_CLASS: Record<TextareaResize, string> = {
  none: "resize-none",
  vertical: "resize-y",
  both: "resize",
};

const STATUS_BORDER: Record<TextareaStatus, string> = {
  default: "border-[var(--star-border-strong)] focus-visible:ring-[var(--star-ring)]",
  success: "border-[var(--star-success)] focus-visible:ring-[var(--star-success)]/30",
  warning: "border-[var(--star-warning)] focus-visible:ring-[var(--star-warning)]/30",
  error: "border-[var(--star-danger)] focus-visible:ring-[var(--star-danger-ring)]",
};

/**
 * 多行输入
 * 三档尺寸、四档状态、三档缩放；autoResize 开启时按内容调整高度。
 * @param props 状态、尺寸、缩放与原生 textarea 属性
 * @returns textarea 元素或带字数统计的容器
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    className,
    invalid = false,
    status,
    size = "md",
    resize = "vertical",
    showCount = false,
    autoResize = false,
    radius,
    onChange,
    rows = 3,
    value,
    maxLength,
    style,
    ...props
  },
  ref,
) {
  const innerRef = useRef<HTMLTextAreaElement | null>(null);
  const resolvedStatus: TextareaStatus = invalid ? "error" : (status ?? "default");
  const presetSize = typeof size === "number" ? "md" : size;
  const baseFieldStyle = radius
    ? { borderRadius: resolveControlRadius(radius), ...customSizeStyle(size, "minHeight") }
    : customSizeStyle(size, "minHeight");

  function setRef(node: HTMLTextAreaElement | null) {
    innerRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as MutableRefObject<HTMLTextAreaElement | null>).current = node;
  }

  const resizeToContent = useCallback(() => {
    const element = innerRef.current;
    if (!element || !autoResize) return;
    element.style.height = "auto";
    element.style.height = `${element.scrollHeight}px`;
  }, [autoResize]);

  useEffect(() => {
    resizeToContent();
  }, [resizeToContent, value]);

  const field = (
    <textarea
      ref={setRef}
      rows={rows}
      value={value}
      maxLength={maxLength}
      aria-invalid={resolvedStatus === "error" || undefined}
      data-star-textarea={showCount ? undefined : ""}
      data-star-motion=""
      data-status={resolvedStatus}
      onChange={(event) => {
        onChange?.(event);
        resizeToContent();
      }}
      className={cn(
        "w-full rounded-[var(--star-radius-sm)] border bg-[var(--star-surface)] leading-relaxed max-sm:text-base",
        "text-[var(--star-fg)] placeholder:text-[var(--star-fg-3)]",
        "transition-[border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease)]",
        "focus-visible:outline-none focus-visible:ring-2",
        "disabled:cursor-not-allowed disabled:opacity-60",
        SIZE_CLASS[presetSize],
        autoResize ? "resize-none overflow-hidden" : RESIZE_CLASS[resize],
        STATUS_BORDER[resolvedStatus],
        !showCount && className,
      )}
      {...props}
      style={showCount ? baseFieldStyle : { ...baseFieldStyle, ...style }}
    />
  );

  if (!showCount) return field;

  return (
    <div
      data-star-textarea=""
      data-star-motion=""
      className={cn("flex w-full min-w-0 flex-col gap-1", className)}
      style={style}
    >
      {field}
      <span className="self-end text-star-2xs tabular-nums text-[var(--star-fg-3)]">
        {String(value ?? "").length}
        {maxLength ? ` / ${maxLength}` : ""}
      </span>
    </div>
  );
});

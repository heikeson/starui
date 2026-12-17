"use client";

import {
  forwardRef,
  useEffect,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { resolveControlRadius, type ControlRadius } from "../../lib/control-radius";
import {
  controlExtentStyle,
  customSizeStyle,
  type ControlExtent,
} from "../../lib/control-size";
import { CloseGlyph } from "../icon/glyphs";

/** 输入框尺寸 */
export type InputSize = "sm" | "md" | "lg";

/** 输入框状态 */
export type InputStatus = "default" | "success" | "warning" | "error";

/** 输入框属性 */
export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "width" | "height" | "prefix"> {
  /** 校验失败态；等价于 status="error" */
  invalid?: boolean;
  /** 尺寸，默认 md；sm 32、md 40、lg 48；传数字按 px 高度自定义 */
  size?: InputSize | number;
  /** 宽度：数字 px、任意 CSS 长度或 auto；默认撑满可用宽度 */
  width?: ControlExtent;
  /** 高度：数字 px、任意 CSS 长度或 auto；默认由 size 决定；宽度为 auto 时不能传 auto */
  height?: ControlExtent;
  /** 状态 */
  status?: InputStatus;
  /** 前置内容（图标 / 单位） */
  prefix?: ReactNode;
  /** 后置内容 */
  suffix?: ReactNode;
  /** 输入框外侧前置附加区 */
  addonBefore?: ReactNode;
  /** 输入框外侧后置附加区 */
  addonAfter?: ReactNode;
  /** 显示字数；有 maxLength 时显示 x / max */
  showCount?: boolean;
  /** 显示清除按钮 */
  clearable?: boolean;
  /** 点击清除 */
  onClear?: () => void;
  /** 圆角槽位：预设档位映射 --star-radius-*，或任意 CSS 长度；缺省随 --star-radius-sm */
  radius?: ControlRadius;
}

const SIZE_CLASS: Record<InputSize, string> = {
  sm: "h-[var(--star-control-h-sm)] text-xs",
  md: "h-[var(--star-control-h-md)] text-sm",
  lg: "h-[var(--star-control-h-lg)] text-base",
};

const STATUS_BORDER: Record<InputStatus, string> = {
  default: "border-[var(--star-border-strong)] focus-within:ring-[var(--star-ring)]",
  success: "border-[var(--star-success)] focus-within:ring-[var(--star-success)]/30",
  warning: "border-[var(--star-warning)] focus-within:ring-[var(--star-warning)]/30",
  error: "border-[var(--star-danger)] focus-within:ring-[var(--star-danger-ring)]",
};

/**
 * 单行输入框
 * 支持三档尺寸、四档状态、前后缀、附加区与字数；没有额外结构时仍渲染单个 input。
 * @param props 原生 input 属性与状态、尺寸和槽位
 * @returns input 元素或带包装的容器
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    className,
    invalid = false,
    size = "md",
    width,
    height,
    status,
    prefix,
    suffix,
    addonBefore,
    addonAfter,
    showCount = false,
    clearable = false,
    onClear,
    radius,
    onChange,
    style,
    type = "text",
    value,
    defaultValue,
    maxLength,
    ...props
  },
  ref,
) {
  const resolvedStatus: InputStatus = invalid ? "error" : (status ?? "default");
  const showClear = clearable && value !== undefined && value !== "";
  const [uncontrolledLength, setUncontrolledLength] = useState(
    () => String(value ?? defaultValue ?? "").length,
  );
  useEffect(() => {
    if (value !== undefined) setUncontrolledLength(String(value).length);
  }, [value]);
  const count = value !== undefined ? String(value).length : uncontrolledLength;
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) setUncontrolledLength(event.target.value.length);
    onChange?.(event);
  };
  const presetSize = typeof size === "number" ? "md" : size;
  const sizeStyle = customSizeStyle(size);
  const extent = controlExtentStyle(width, height);
  const hasAddons = Boolean(addonBefore || addonAfter);
  // 带附加区时根节点是外层包装：宽度作用于整体，高度仍由输入框本体承担
  const addonWidthStyle = extent.style?.width !== undefined
    ? { width: extent.style.width }
    : undefined;
  const fieldHeightStyle = extent.style?.height !== undefined
    ? { height: extent.style.height }
    : undefined;
  // 圆角槽位走内联样式覆盖 rounded 类；带附加区时由外层统一接管圆角，不在内层覆盖
  const radiusStyle = !addonBefore && !addonAfter && radius
    ? { borderRadius: resolveControlRadius(radius) }
    : undefined;
  const fieldClass = cn(
    "w-full min-w-0 bg-transparent text-[var(--star-fg)] placeholder:text-[var(--star-fg-3)]",
    "focus-visible:outline-none",
    "disabled:cursor-not-allowed disabled:opacity-60",
    "max-sm:text-base",
  );

  const control = (
    <div
      data-star-input=""
      data-star-motion=""
      data-status={resolvedStatus}
      data-size={String(size)}
      className={cn(
        "flex w-full items-center gap-2 rounded-[var(--star-radius-sm)] border bg-[var(--star-surface)] px-3",
        "transition-[border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "focus-within:ring-2",
        "has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-60",
        SIZE_CLASS[presetSize],
        extent.heightAuto && "h-auto",
        STATUS_BORDER[resolvedStatus],
        "max-sm:h-11",
        !hasAddons && className,
      )}
      style={{
        ...sizeStyle,
        ...(hasAddons ? fieldHeightStyle : extent.style),
        ...radiusStyle,
        ...(hasAddons ? null : style),
      }}
    >
      {prefix ? (
        <span aria-hidden="true" className="shrink-0 text-[var(--star-fg-3)]">
          {prefix}
        </span>
      ) : null}

      <input
        ref={ref}
        type={type}
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        maxLength={maxLength}
        aria-invalid={resolvedStatus === "error" || undefined}
        className={cn(fieldClass, !prefix && !suffix && !showClear && !showCount && "px-0")}
        onChange={handleChange}
        {...props}
      />

      {showClear ? (
        <button
          type="button"
          aria-label="清除"
          onClick={onClear}
          className={cn(
            "inline-flex size-5 shrink-0 items-center justify-center rounded-full",
            "text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          )}
        >
          <CloseGlyph className="size-3" strokeWidth={2} />
        </button>
      ) : null}

      {suffix ? <span className="shrink-0 text-xs text-[var(--star-fg-3)]">{suffix}</span> : null}
      {showCount ? (
        <span className="shrink-0 text-star-2xs tabular-nums text-[var(--star-fg-3)]">
          {count}
          {maxLength ? ` / ${maxLength}` : ""}
        </span>
      ) : null}
    </div>
  );

  if (!addonBefore && !addonAfter) {
    if (!prefix && !suffix && !showClear && !showCount) {
      return (
        <input
          ref={ref}
          type={type}
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          maxLength={maxLength}
          aria-invalid={resolvedStatus === "error" || undefined}
          data-star-input=""
          data-star-motion=""
          data-status={resolvedStatus}
          data-size={String(size)}
          className={cn(
            SIZE_CLASS[presetSize],
            "w-full rounded-[var(--star-radius-sm)] border bg-[var(--star-surface)] px-3",
            "transition-[border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
            "focus-visible:outline-none focus-visible:ring-2",
            extent.heightAuto && "h-auto",
            "max-sm:h-11 max-sm:text-base",
            STATUS_BORDER[resolvedStatus],
            className,
          )}
          style={{ ...sizeStyle, ...extent.style, ...radiusStyle, ...style }}
          onChange={handleChange}
          {...props}
        />
      );
    }
    return control;
  }

  return (
    <div
      className={cn("flex w-full min-w-0 items-stretch", className)}
      style={{ ...addonWidthStyle, ...style }}
    >
      {addonBefore ? (
        <span className="inline-flex shrink-0 items-center rounded-l-[var(--star-radius-sm)] border border-r-0 border-[var(--star-border-strong)] bg-[var(--star-surface-2)] px-3 text-xs text-[var(--star-fg-2)]">
          {addonBefore}
        </span>
      ) : null}
      <div className={cn("min-w-0 flex-1", addonBefore && "[&>div]:rounded-l-none", addonAfter && "[&>div]:rounded-r-none")}>
        {control}
      </div>
      {addonAfter ? (
        <span className="inline-flex shrink-0 items-center rounded-r-[var(--star-radius-sm)] border border-l-0 border-[var(--star-border-strong)] bg-[var(--star-surface-2)] px-3 text-xs text-[var(--star-fg-2)]">
          {addonAfter}
        </span>
      ) : null}
    </div>
  );
});

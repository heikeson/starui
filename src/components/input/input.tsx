import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 输入框尺寸 */
export type InputSize = "sm" | "md" | "lg";

/** 输入框属性 */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  /** 校验失败态：描边转危险色，并标记 aria-invalid */
  invalid?: boolean;
  /** 尺寸，默认 md；sm 32、md 40、lg 48 */
  size?: InputSize;
  /** 前置内容（图标 / 单位），只在有前后缀时启用包裹层 */
  prefix?: ReactNode;
  /** 后置内容 */
  suffix?: ReactNode;
  /** 显示清除按钮；需要配合 `onClear` 或受控 `value` 使用 */
  clearable?: boolean;
  /** 点击清除 */
  onClear?: () => void;
}

const SIZE_CLASS: Record<InputSize, string> = {
  sm: "h-8 text-xs",
  md: "h-10 text-sm",
  lg: "h-12 text-sm",
};

const WRAP_SIZE_CLASS: Record<InputSize, string> = {
  sm: "h-8 text-xs",
  md: "h-10 text-sm",
  lg: "h-12 text-sm",
};

/**
 * 单行输入框
 * 没有前后缀时直接渲染 `<input>`，不额外包一层；有 `prefix` / `suffix` / `clearable` 时
 * 才套一个容器，把图标、单位、清除按钮排在两侧，焦点环仍然只在真正聚焦时出现。
 * 三档尺寸对应 32 / 40 / 48，移动端字号始终 ≥16px，避免 iOS 聚焦放大整页。
 * @param props 原生 input 属性 + 校验态、尺寸与前后缀
 * @returns input 元素或带前后缀的容器
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    className,
    invalid = false,
    size = "md",
    prefix,
    suffix,
    clearable = false,
    onClear,
    type = "text",
    value,
    ...props
  },
  ref,
) {
  const fieldClass = cn(
    "w-full min-w-0 bg-transparent text-[var(--star-fg)] placeholder:text-[var(--star-fg-3)]",
    "focus-visible:outline-none",
    "disabled:cursor-not-allowed disabled:opacity-60",
    "max-sm:text-base",
  );

  // 没有前后缀 / 清除按钮时保持最朴素的单元素形态
  if (!prefix && !suffix && !clearable) {
    return (
      <input
        ref={ref}
        type={type}
        value={value}
        aria-invalid={invalid || undefined}
        className={cn(
          SIZE_CLASS[size],
          "w-full rounded-[var(--star-radius-sm)] border bg-[var(--star-surface)] px-3",
          "border-[var(--star-border-strong)]",
          "transition-[border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          "max-sm:h-11 max-sm:text-base",
          invalid && "border-[var(--star-danger)] focus-visible:ring-[var(--star-danger-ring)]",
          className,
        )}
        {...props}
      />
    );
  }

  const showClear = clearable && value !== undefined && value !== "";

  return (
    <div
      data-star-motion=""
      className={cn(
        WRAP_SIZE_CLASS[size],
        "flex w-full items-center gap-2 rounded-[var(--star-radius-sm)] border bg-[var(--star-surface)] px-3",
        "border-[var(--star-border-strong)]",
        "transition-[border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "focus-within:ring-2 focus-within:ring-[var(--star-ring)]",
        "has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-60",
        invalid && "border-[var(--star-danger)] focus-within:ring-[var(--star-danger-ring)]",
        "max-sm:h-11",
        className,
      )}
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
        aria-invalid={invalid || undefined}
        className={fieldClass}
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
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            className="size-3"
          >
            <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
      ) : null}

      {suffix ? (
        <span className="shrink-0 text-xs text-[var(--star-fg-3)]">{suffix}</span>
      ) : null}
    </div>
  );
});

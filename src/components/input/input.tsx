import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 输入框属性 */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** 校验失败态：描边转危险色，并标记 aria-invalid */
  invalid?: boolean;
}

/**
 * 单行输入框
 * @param props 原生 input 属性 + 校验态
 * @returns input 元素
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, invalid = false, type = "text", ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      type={type}
      aria-invalid={invalid || undefined}
      className={cn(
        // 移动端字号 ≥16px，否则 iOS 聚焦时会自动放大整页
        "h-10 w-full rounded-[var(--star-radius-sm)] border bg-[var(--star-surface)] px-3 text-sm max-sm:h-11 max-sm:text-base",
        "text-[var(--star-fg)] placeholder:text-[var(--star-fg-3)]",
        "border-[var(--star-border-strong)]",
        "transition-[border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        "disabled:cursor-not-allowed disabled:opacity-60",
        invalid &&
          "border-[var(--star-danger)] focus-visible:ring-[var(--star-danger-ring)]",
        className,
      )}
      {...props}
    />
  );
});

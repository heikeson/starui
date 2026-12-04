"use client";

import {
  forwardRef,
  useEffect,
  useRef,
  type InputHTMLAttributes,
  type MutableRefObject,
} from "react";
import { cn } from "../../lib/cn";

/** 复选框属性 */
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** 半选态：只改外观与原生 indeterminate，勾选逻辑仍由 checked 控制 */
  indeterminate?: boolean;
  /** 校验失败态 */
  invalid?: boolean;
}

/** 勾选图标 */
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true" className="size-3">
      <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 半选图标 */
function MinusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true" className="size-3">
      <path d="M6 12h12" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 复选框
 * 基于原生 input，键盘与表单行为不另造；外观用 appearance-none 加叠层图标实现。
 * @param props 半选态、校验态与原生 input 属性
 * @returns 复选框
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { className, indeterminate = false, invalid = false, disabled, ...props },
  ref,
) {
  const innerRef = useRef<HTMLInputElement | null>(null);

  function setRef(node: HTMLInputElement | null) {
    innerRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as MutableRefObject<HTMLInputElement | null>).current = node;
  }

  useEffect(() => {
    if (innerRef.current) innerRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <span
      className={cn("group relative inline-flex size-4 shrink-0 items-center justify-center", disabled && "opacity-50")}
      data-indeterminate={indeterminate || undefined}
    >
      <input
        ref={setRef}
        type="checkbox"
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cn(
          "peer size-4 appearance-none rounded-[4px] border border-[var(--star-border-strong)] bg-[var(--star-surface)]",
          "transition-[background-color,border-color] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
          "checked:border-[var(--star-primary)] checked:bg-[var(--star-primary)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
          "disabled:cursor-not-allowed",
          invalid && "border-[var(--star-danger)]",
          className,
        )}
        {...props}
      />
      <span
        data-star-motion=""
        className="pointer-events-none absolute scale-50 text-[var(--star-primary-fg)] opacity-0 transition-[opacity,transform] duration-[var(--star-duration)] ease-[var(--star-ease-spring)] peer-checked:scale-100 peer-checked:opacity-100 group-data-[indeterminate=true]:hidden"
      >
        <CheckIcon />
      </span>
      <span
        data-star-motion=""
        className="pointer-events-none absolute scale-50 text-[var(--star-primary-fg)] opacity-0 transition-[opacity,transform] duration-[var(--star-duration)] ease-[var(--star-ease-spring)] group-data-[indeterminate=true]:scale-100 group-data-[indeterminate=true]:opacity-100"
      >
        <MinusIcon />
      </span>
    </span>
  );
});

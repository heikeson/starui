"use client";

import {
  createContext,
  useContext,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

interface RadioGroupContextValue {
  name: string;
  value: string;
  setValue: (next: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

/** 单选组属性 */
export interface RadioGroupProps {
  /** 受控值 */
  value?: string;
  /** 非受控初始值 */
  defaultValue?: string;
  /** 值变化回调 */
  onValueChange?: (value: string) => void;
  /** 表单字段名；不传则内部生成 */
  name?: string;
  /** 排列方向，默认 vertical */
  orientation?: "vertical" | "horizontal";
  children: ReactNode;
  className?: string;
}

/**
 * 单选组
 * 用原生 radio input 承载语义与键盘行为（方向键在组内移动），
 * 视觉圆点由 CSS 绘制，焦点环和禁用态与其它表单组件一致。
 * @param props 受控值、回调、字段名与方向
 * @returns 单选组容器
 */
export function RadioGroup({
  value,
  defaultValue = "",
  onValueChange,
  name,
  orientation = "vertical",
  children,
  className,
}: RadioGroupProps) {
  const [internal, setInternal] = useState(defaultValue);
  const baseId = useId();
  const current = value ?? internal;

  function setValue(next: string) {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }

  return (
    <RadioGroupContext.Provider
      value={{ name: name ?? `${baseId}-radio`, value: current, setValue }}
    >
      <div
        role="radiogroup"
        aria-orientation={orientation}
        className={cn(
          "flex",
          orientation === "vertical" ? "flex-col gap-2" : "flex-row flex-wrap gap-4",
          className,
        )}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

/** 单选项属性 */
export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value"> {
  /** 该项的值 */
  value: string;
  /** 文案 */
  label?: ReactNode;
}

/**
 * 单选项
 * @param props 值、文案与原生 input 属性
 * @returns 单选项
 */
export function Radio({ className, value, label, disabled, ...props }: RadioProps) {
  const ctx = useContext(RadioGroupContext);
  if (!ctx) throw new Error("Radio 必须放在 <RadioGroup> 内部使用");
  const checked = ctx.value === value;
  const inputId = `${ctx.name}-${value}`;

  return (
    <label
      htmlFor={inputId}
      className={cn(
        "group inline-flex touch-manipulation items-center gap-2 text-sm text-[var(--star-fg)]",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className,
      )}
    >
      <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
        <input
          id={inputId}
          type="radio"
          name={ctx.name}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={() => ctx.setValue(value)}
          className={cn(
            "peer size-4 appearance-none rounded-full border border-[var(--star-border-strong)] bg-[var(--star-surface)]",
            "transition-[background-color,border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
            "checked:border-[var(--star-primary)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
          )}
          {...props}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute size-2 scale-0 rounded-full bg-[var(--star-primary)]",
            "transition-transform duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
            "peer-checked:scale-100",
          )}
        />
      </span>
      {label ? <span>{label}</span> : null}
    </label>
  );
}

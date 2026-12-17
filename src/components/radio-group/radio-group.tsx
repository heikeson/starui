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
import { customBoxStyle, isCustomSize } from "../../lib/control-size";

/** 单选尺寸：预设档位或任意 px 边长 */
export type RadioSize = "sm" | "md" | number;

interface RadioGroupContextValue {
  name: string;
  value: string;
  setValue: (next: string) => void;
  size: RadioSize;
  variant: "dot" | "card";
  disabled: boolean;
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
  /** 尺寸：预设档位或任意 px 边长，默认 md */
  size?: RadioSize;
  /** 外观：圆点或卡片 */
  variant?: "dot" | "card";
  /** 整组禁用 */
  disabled?: boolean;
  /** 单选选项 */
  children: ReactNode;
  /** 追加到根节点的类名 */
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
  size = "md",
  variant = "dot",
  disabled = false,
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
      value={{ name: name ?? `${baseId}-radio`, value: current, setValue, size, variant, disabled }}
    >
      <div
        role="radiogroup"
        data-star-radio-group=""
        data-star-motion=""
        data-size={String(size)}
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
  /** 说明 */
  description?: ReactNode;
}

/**
 * 单选项
 * @param props 值、文案与原生 input 属性
 * @returns 单选项
 */
export function Radio({ className, value, label, description, disabled, style, ...props }: RadioProps) {
  const ctx = useContext(RadioGroupContext);
  if (!ctx) throw new Error("Radio 必须放在 <RadioGroup> 内部使用");
  const checked = ctx.value === value;
  const inputId = `${ctx.name}-${value}`;
  const isDisabled = Boolean(disabled || ctx.disabled);
  const customBox = isCustomSize(ctx.size) ? customBoxStyle(ctx.size) : undefined;
  const dotSize = !customBox && (ctx.size === "sm" ? "size-3.5" : "size-4");
  const dotPx = isCustomSize(ctx.size) ? Math.max(6, Math.round(ctx.size * 0.5)) : 8;
  const labelStyle = isCustomSize(ctx.size)
    ? { fontSize: `${Math.max(12, Math.round(ctx.size * 0.875))}px`, ...style }
    : style;

  return (
    <label
      htmlFor={inputId}
      data-star-radio=""
      className={cn(
        "group inline-flex min-w-0 touch-manipulation items-center gap-2 text-[var(--star-fg)]",
        !isCustomSize(ctx.size) && (ctx.size === "sm" ? "text-xs" : "text-sm"),
        ctx.variant === "card" &&
          cn(
            "w-full items-start rounded-[var(--star-radius-md)] border p-3 transition-colors",
            checked
              ? "border-[var(--star-primary)] bg-[var(--star-primary-soft)]"
              : "border-[var(--star-border)] hover:bg-[var(--star-surface-2)]",
          ),
        isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className,
      )}
      style={labelStyle}
    >
      <span
        className={cn("relative inline-flex shrink-0 items-center justify-center", dotSize, ctx.variant === "card" && "mt-0.5")}
        style={customBox}
      >
        <input
          id={inputId}
          type="radio"
          name={ctx.name}
          value={value}
          checked={checked}
          disabled={isDisabled}
          onChange={() => ctx.setValue(value)}
          className={cn(
            "peer appearance-none rounded-full border border-[var(--star-border-strong)] bg-[var(--star-surface)]",
            dotSize,
            "transition-[background-color,border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
            "checked:border-[var(--star-primary)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
          )}
          style={customBox}
          {...props}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute size-2 scale-0 rounded-full bg-[var(--star-primary)]",
            "transition-transform duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
            "peer-checked:scale-100",
          )}
          style={{ width: dotPx, height: dotPx }}
        />
      </span>
      {label || description ? (
        <span className="flex min-w-0 flex-col gap-0.5">
          {label ? <span>{label}</span> : null}
          {description ? <span className="text-xs text-[var(--star-fg-3)]">{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
}

"use client";

import {
  forwardRef,
  useEffect,
  useRef,
  type InputHTMLAttributes,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { customBoxStyle, isCustomSize } from "../../lib/control-size";
import { CHECK_PATH } from "../icon/glyphs";

/** 复选框属性 */
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** 半选态：只改外观与原生 indeterminate，勾选逻辑仍由 checked 控制 */
  indeterminate?: boolean;
  /** 校验失败态 */
  invalid?: boolean;
  /** 尺寸：预设档位或任意 px 边长，默认 md */
  size?: "sm" | "md" | number;
  /**
   * 命中区扩大到 ≥44×44（视觉仍是 16px 方块，用 ::after 透明区撑开），
   * 适合列表行首无内建标签的场景；默认 false。
   */
  hitArea?: boolean;
  /** 控件下方说明槽位 */
  description?: ReactNode;
}

/**
 * 勾选图标。
 * 用 `pathLength=1` 把路径长度归一化，描线交给 CSS 的 `star-check-draw`，
 * 勾选时是「画出来」而不是「弹出来」。路径数据复用 icon 模块的 CHECK_PATH。
 */
function CheckIcon({ size }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      aria-hidden="true"
      className="size-3"
      style={isCustomSize(size) ? customBoxStyle(size) : undefined}
    >
      <path
        d={CHECK_PATH}
        pathLength={1}
        data-star-check-mark=""
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 半选图标 */
function MinusIcon({ size }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      aria-hidden="true"
      className="size-3"
      style={isCustomSize(size) ? customBoxStyle(size) : undefined}
    >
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
  {
    className,
    indeterminate = false,
    invalid = false,
    size = "md",
    hitArea = false,
    description,
    disabled,
    style,
    ...props
  },
  ref,
) {
  const innerRef = useRef<HTMLInputElement | null>(null);
  const customBox = isCustomSize(size) ? customBoxStyle(size) : undefined;
  const iconSize = isCustomSize(size) ? Math.max(8, Math.round(size * 0.75)) : undefined;

  function setRef(node: HTMLInputElement | null) {
    innerRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as MutableRefObject<HTMLInputElement | null>).current = node;
  }

  useEffect(() => {
    if (innerRef.current) innerRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const control = (
    <span
      data-star-checkbox={description ? undefined : ""}
      data-star-motion=""
      className={cn(
        "group relative inline-flex shrink-0 items-center justify-center",
        !customBox && (size === "sm" ? "size-3.5" : "size-4"),
        // 命中区 ≥44px：16px 视觉 + 每边 14px 透明区（触屏规范 R-5）
        hitArea && "after:absolute after:-inset-[14px] after:content-['']",
        disabled && "opacity-50",
        !description && className,
      )}
      style={description ? customBox : { ...customBox, ...style }}
      data-indeterminate={indeterminate || undefined}
      data-size={String(size)}
    >
      <input
        ref={setRef}
        type="checkbox"
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cn(
          "peer appearance-none rounded-[var(--star-radius-xs)] border border-[var(--star-border-strong)] bg-[var(--star-surface)]",
          !customBox && (size === "sm" ? "size-3.5" : "size-4"),
          /* 勾选（出现）用常规时长，取消（消失）用更短的 fast，避免取消时拖 */
          "transition-[background-color,border-color] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)] peer-checked:duration-[var(--star-duration)]",
          "checked:border-[var(--star-primary)] checked:bg-[var(--star-primary)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
          "disabled:cursor-not-allowed",
          invalid && "border-[var(--star-danger)]",
        )}
        style={customBox}
        {...props}
      />
      <span
        data-star-motion=""
        className="pointer-events-none absolute text-[var(--star-primary-fg)] opacity-0 transition-opacity duration-[var(--star-duration-fast)] ease-[var(--star-ease-out)] peer-checked:opacity-100 peer-checked:duration-[var(--star-duration)] group-data-[indeterminate=true]:hidden"
      >
        <CheckIcon size={iconSize} />
      </span>
      <span
        data-star-motion=""
        className="pointer-events-none absolute scale-50 text-[var(--star-primary-fg)] opacity-0 transition-[opacity,transform] duration-[var(--star-duration-fast)] ease-[var(--star-ease-out)] group-data-[indeterminate=true]:scale-100 group-data-[indeterminate=true]:opacity-100"
      >
        <MinusIcon size={iconSize} />
      </span>
    </span>
  );

  if (!description) return control;
  return (
    <label
      data-star-checkbox=""
      className={cn("inline-flex items-start gap-2", disabled && "cursor-not-allowed", className)}
      style={style}
    >
      {control}
      <span className="text-xs leading-4 text-[var(--star-fg-2)]">{description}</span>
    </label>
  );
});

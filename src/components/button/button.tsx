"use client";

import { forwardRef, type ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { cn } from "../../lib/cn";
import { customSizeStyle } from "../../lib/control-size";
import { SPRING_SNAPPY } from "../../lib/motion";
import { Spinner } from "../spinner";

/** 按钮语义类型 */
export type ButtonType = "primary" | "default" | "dashed" | "text" | "link";

/** 兼容旧版外观命名 */
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";

/** 按钮尺寸 */
export type ButtonSize = "sm" | "md" | "lg" | "xl" | "icon";

/** 按钮圆角：预设令牌，或任意 CSS 长度 / 函数 */
export type ButtonRadius = "sm" | "md" | "lg" | "full" | (string & {});

const RADIUS_VALUE: Record<"sm" | "md" | "lg" | "full", string> = {
  sm: "var(--star-radius-sm)",
  md: "var(--star-radius-md)",
  lg: "var(--star-radius-lg)",
  full: "var(--star-radius-full)",
};

interface ButtonVariantOptions {
  type?: ButtonType;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  block?: boolean;
  danger?: boolean;
}

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: "h-[var(--star-control-h-sm)] px-3 text-sm",
  md: "h-[var(--star-control-h-md)] px-4 text-sm",
  lg: "h-[var(--star-control-h-lg)] px-5 text-base",
  xl: "h-[var(--star-control-h-xl)] px-6 text-lg",
  icon: "size-[var(--star-control-h-md)] p-0",
};

const TYPE_CLASS: Record<ButtonType, string> = {
  primary:
    "border-transparent bg-[var(--star-primary)] text-[var(--star-primary-fg)] hover:bg-[var(--star-primary-hover)]",
  default:
    "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg)] hover:bg-[var(--star-surface-2)]",
  dashed:
    "border-dashed border-[var(--star-border-strong)] bg-transparent text-[var(--star-fg)] hover:bg-[var(--star-surface-2)]",
  text:
    "border-transparent bg-transparent text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
  link:
    "border-transparent bg-transparent px-0 text-[var(--star-primary)] underline-offset-4 hover:underline",
};

const LEGACY_VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: TYPE_CLASS.primary,
  secondary:
    "border-transparent bg-[var(--star-surface-2)] text-[var(--star-fg)] hover:bg-[var(--star-surface-3)]",
  outline: TYPE_CLASS.default,
  ghost: TYPE_CLASS.text,
  danger:
    "border-transparent bg-[var(--star-danger)] text-[var(--star-danger-fg)] hover:bg-[var(--star-danger-hover)]",
};

/** 旧 variant 到材质包可识别的语义 data-type 映射 */
const LEGACY_DATA_TYPE: Record<ButtonVariant, ButtonType | "danger"> = {
  primary: "primary",
  secondary: "default",
  outline: "default",
  ghost: "text",
  danger: "danger",
};

/**
 * 生成按钮类名
 * @param options 类型、尺寸与宽度
 * @returns 类名字符串
 */
export function buttonVariants({
  type,
  variant,
  size = "md",
  fullWidth,
  block,
  danger,
}: ButtonVariantOptions = {}) {
  const visual = variant ? LEGACY_VARIANT_CLASS[variant] : TYPE_CLASS[type ?? "primary"];
  return cn(
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium",
    "rounded-[var(--star-radius-sm)] border",
    "transition-[background-color,border-color,color,box-shadow,transform]",
    "duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
    "disabled:pointer-events-none disabled:opacity-50",
    SIZE_CLASS[size],
    visual,
    danger &&
      "border-transparent bg-[var(--star-danger)] text-[var(--star-danger-fg)] hover:bg-[var(--star-danger-hover)]",
    (block || fullWidth) && "w-full",
  );
}

/** 按钮属性 */
export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children" | "type"> {
  /** 语义类型；优先于兼容用的 `variant` */
  type?: ButtonType;
  /** 旧版外观命名，保留兼容 */
  variant?: ButtonVariant;
  /** 尺寸，默认 md；传数字按 px 高度自定义 */
  size?: ButtonSize | number;
  /** 圆角：sm / md / lg / full，或任意 CSS 值；默认跟随令牌 sm */
  radius?: ButtonRadius;
  /** 自定义背景色（品牌色）：覆盖 type 的背景，文字默认取 --star-on-brand */
  color?: string;
  /** 自定义文字色：配合 color 使用，浅色底请传深色文字 */
  textColor?: string;
  /** 危险操作 */
  danger?: boolean;
  /** 撑满容器 */
  block?: boolean;
  /** 旧版撑满容器命名 */
  fullWidth?: boolean;
  /** 原生 button type，默认 button */
  htmlType?: "button" | "submit" | "reset";
  /** 前置图标槽位 */
  icon?: ReactNode;
  /** 加载态 */
  loading?: boolean;
  /** 按钮内容 */
  children?: ReactNode;
}

/**
 * 按钮
 * 五档语义类型 × 四档尺寸；`danger` 独立于类型，`block` 控制宽度，
 * `icon` 为前置槽位，`color` / `textColor` 用于品牌色底（分享渠道等），
 * 原生提交行为通过 `htmlType` 指定。
 * @param props 类型、尺寸、状态与原生按钮属性
 * @returns 按钮元素
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    type,
    variant,
    size = "md",
    radius,
    color,
    textColor,
    danger = false,
    block = false,
    fullWidth = false,
    htmlType = "button",
    icon,
    loading = false,
    disabled,
    style,
    children,
    ...props
  },
  ref,
) {
  const reduce = useReducedMotion();
  const pressable = !disabled && !loading && !reduce;
  const dataType = type ?? (variant ? LEGACY_DATA_TYPE[variant] : "primary");
  const presetSize = typeof size === "number" ? "md" : size;

  return (
    <motion.button
      ref={ref}
      type={htmlType}
      className={cn(
        buttonVariants({ type, variant, size: presetSize, block, fullWidth, danger }),
        reduce && "active:brightness-[0.97]",
        color && "hover:opacity-90",
        className,
      )}
      disabled={Boolean(disabled) || loading}
      aria-busy={loading || undefined}
      style={{
        ...customSizeStyle(size),
        ...(radius
          ? { borderRadius: RADIUS_VALUE[radius as keyof typeof RADIUS_VALUE] ?? radius }
          : null),
        ...(color ? { backgroundColor: color } : null),
        ...(color ? { color: textColor ?? "var(--star-on-brand)" } : textColor ? { color: textColor } : null),
        ...style,
      }}
      data-type={dataType}
      data-star-button=""
      data-size={String(size)}
      data-danger={String(danger)}
      data-block={String(block || fullWidth)}
      data-color={color}
      whileTap={pressable ? { scale: 0.99, y: 1 } : undefined}
      transition={SPRING_SNAPPY}
      data-star-motion=""
      {...props}
    >
      {loading ? <Spinner size="sm" label="加载中" /> : icon}
      {children}
    </motion.button>
  );
});

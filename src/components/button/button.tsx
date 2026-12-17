"use client";

import { forwardRef, type ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { cn } from "../../lib/cn";
import { resolveControlRadius, type ControlRadius } from "../../lib/control-radius";
import { controlExtentStyle, customSizeStyle, type ControlExtent } from "../../lib/control-size";
import { SPRING_SNAPPY } from "../../lib/motion";
import { Spinner } from "../spinner";

/** 按钮语义类型 */
export type ButtonType = "primary" | "default" | "dashed" | "text" | "link";

/** 兼容旧版外观命名 */
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";

/** 按钮尺寸 */
export type ButtonSize = "sm" | "md" | "lg" | "xl" | "icon";

/** 按钮配色槽位；每个槽位取当前材质包的对应状态色 */
export const BUTTON_COLOR_SLOTS = ["primary", "success", "warning", "danger", "info"] as const;

/** 配色槽位名 */
export type ButtonColorSlot = (typeof BUTTON_COLOR_SLOTS)[number];

/** 按钮配色：槽位名，或任意 CSS 颜色（品牌色，退出材质包适配） */
export type ButtonColor = ButtonColorSlot | (string & {});

/** 按钮圆角：预设令牌，或任意 CSS 长度 / 函数（与 input / textarea 共用同一槽位） */
export type ButtonRadius = ControlRadius;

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
    "border-transparent bg-[var(--star-btn-bg,var(--star-primary))] text-[var(--star-btn-fg,var(--star-primary-fg))] hover:bg-[var(--star-btn-hover,var(--star-primary-hover))]",
  default:
    "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg)] hover:bg-[var(--star-surface-2)]",
  dashed:
    "border-dashed border-[var(--star-border-strong)] bg-transparent text-[var(--star-fg)] hover:bg-[var(--star-surface-2)]",
  text:
    "border-transparent bg-transparent text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
  link:
    "border-transparent bg-transparent px-0 text-[var(--star-btn-fg,var(--star-primary))] underline-offset-4 hover:underline",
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
    // transform 交给 motion 的 whileTap 逐帧写；列进 CSS 过渡会让每帧再补一次 180ms 过渡，按压发黏
    "transition-[background-color,border-color,color,box-shadow]",
    "duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-btn-ring,var(--star-ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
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
  /** 宽度：数字 px、任意 CSS 长度或 auto；默认 auto（由内容决定） */
  width?: ControlExtent;
  /** 高度：数字 px、任意 CSS 长度或 auto；默认由 size 决定；宽度为 auto 时不能传 auto */
  height?: ControlExtent;
  /** 圆角：sm / md / lg / full，或任意 CSS 值；默认跟随令牌 sm */
  radius?: ButtonRadius;
  /**
   * 配色：primary / success / warning / danger / info 五个槽位，
   * 取当前材质包对应的状态色；也可传任意 CSS 颜色作品牌色（此时不参与材质包适配）。
   */
  color?: ButtonColor;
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
 * `icon` 为前置槽位，`color` 取配色槽位或品牌色，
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
    width,
    height,
    radius,
    color,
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
  const extent = controlExtentStyle(width, height);

  // 槽位名走材质包令牌；其余字符串视为品牌色，直接内联并退出适配
  const slot = color && (BUTTON_COLOR_SLOTS as readonly string[]).includes(color) ? color : null;
  const brand = color && !slot ? color : null;
  const slotVars = slot
    ? {
        "--star-btn-bg": `var(--star-${slot})`,
        "--star-btn-hover": `var(--star-${slot}-hover, var(--star-${slot}))`,
        "--star-btn-fg": `var(--star-${slot}-fg, var(--star-on-brand))`,
        "--star-btn-ring": `var(--star-${slot}-ring, var(--star-ring))`,
      }
    : null;
  // 兼容直接在按钮 CSS 里读 --star-primary* 的材质包：非主色槽位顺带重定向主色变量
  const primaryAlias =
    slot && slot !== "primary"
      ? {
          "--star-primary": `var(--star-${slot})`,
          "--star-primary-hover": `var(--star-${slot}-hover, var(--star-${slot}))`,
          "--star-primary-fg": `var(--star-${slot}-fg, var(--star-on-brand))`,
        }
      : null;

  return (
    <motion.button
      ref={ref}
      type={htmlType}
      className={cn(
        buttonVariants({ type, variant, size: presetSize, block, fullWidth, danger }),
        extent.heightAuto && "h-auto",
        reduce && "active:brightness-[0.97]",
        brand && "hover:opacity-90",
        className,
      )}
      disabled={Boolean(disabled) || loading}
      aria-busy={loading || undefined}
      style={{
        ...customSizeStyle(size),
        ...extent.style,
        ...(radius ? { borderRadius: resolveControlRadius(radius) } : null),
        ...slotVars,
        ...primaryAlias,
        ...(brand ? { backgroundColor: brand, color: "var(--star-on-brand)" } : null),
        ...style,
      }}
      data-type={dataType}
      data-star-button=""
      data-size={String(size)}
      data-danger={String(danger)}
      data-block={String(block || fullWidth)}
      data-color={slot ?? (brand ? "custom" : undefined)}
      data-color-value={brand ?? undefined}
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

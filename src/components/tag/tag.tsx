import type { CSSProperties, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { customSizeStyle } from "../../lib/control-size";

/** 尺寸：24 / 32 / 40 高，字号 12 / 14 / 16 */
export type TagSize = "small" | "medium" | "large";

/** 外观：实心浅底 / 描边 / 虚线描边 / 纯色浅底无边框 */
export type TagVariant = "solid" | "outlined" | "dashed" | "soft";

/** 形状：胶囊 / 矩形 */
export type TagShape = "pill" | "rect";

/** 命名色板：默认色 + 12 个语义色 */
export type TagColor =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "violet"
  | "pink"
  | "teal"
  | "orange"
  | "lime"
  | "amber"
  | "slate";

/** 标签属性 */
export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, "onClick"> {
  /** 尺寸，默认 medium；传数字按 px 高度自定义 */
  size?: TagSize | number;
  /** 外观，默认 soft */
  variant?: TagVariant;
  /** 形状，默认 pill */
  shape?: TagShape;
  /** 前置状态点 */
  dot?: boolean;
  /** 命名色，默认 default（跟随令牌的中性色） */
  color?: TagColor | (string & {});
  /** 可关闭 */
  closable?: boolean;
  /** 关闭回调（会先阻止冒泡，不触发整枚的 onClick） */
  onClose?: (event: MouseEvent<HTMLElement>) => void;
  /** 点击整枚；传了才可交互，禁用时不交互 */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** 禁用：降到静态形态，关闭按钮也不可用 */
  disabled?: boolean;
  /** 标签内容 */
  children?: ReactNode;
}

const SIZE_CLASS: Record<TagSize, string> = {
  small: "h-6 gap-1 px-2.5 text-xs",
  medium: "h-8 gap-1 px-3 text-sm",
  large: "h-10 gap-1.5 px-4 text-base",
};

/** 命名色板：base 用于 solid 底 / outlined 描边，softBg + softFg 用于 soft 外观 */
const PALETTE: Record<
  Exclude<TagColor, "default">,
  { base: string; softBg: string; softFg: string }
> = {
  primary: { base: "#4f7cff", softBg: "#e8eeff", softFg: "#1e40af" },
  success: { base: "#2fa36b", softBg: "#e6f6ee", softFg: "#16653f" },
  warning: { base: "#d9a521", softBg: "#fdf5df", softFg: "#7a5a06" },
  danger: { base: "#e05a58", softBg: "#fde9e8", softFg: "#8f2422" },
  info: { base: "#4aa3c7", softBg: "#e6f4f9", softFg: "#155e75" },
  violet: { base: "#a06ee0", softBg: "#f3e9fc", softFg: "#5b21b6" },
  pink: { base: "#ee7fa2", softBg: "#fdebf1", softFg: "#9d174d" },
  teal: { base: "#3fb39b", softBg: "#e4f7f3", softFg: "#115e56" },
  orange: { base: "#e8945f", softBg: "#fdf0e5", softFg: "#9a3d0b" },
  lime: { base: "#9dba3c", softBg: "#f4f9e2", softFg: "#4d6b0c" },
  amber: { base: "#e2b93b", softBg: "#fdf7e0", softFg: "#78580a" },
  slate: { base: "#7c8a9c", softBg: "#eef1f5", softFg: "#3b4758" },
};

/**
 * 标签
 * 与参考实现对齐：尺寸 24/32/40（字号 12/14/16、水平内边距 10/12/16）、描边恒 1.5px、圆角恒胶囊。
 * 外观语义也照原样：`solid` 是浅底 + 同色描边，`soft` 是浅底无描边，`outlined` / `dashed` 透明底只留描边。
 * 交互判定为 `onClick && !disabled`：只有这样才能拿到 `role="button"`、`tabIndex` 与 Enter / 空格；
 * 关闭按钮先 `stopPropagation` 再判断禁用，点 × 不会误触整枚点击。
 * @param props 尺寸、外观、颜色、关闭与点击行为
 * @returns 标签元素
 */
export function Tag({
  className,
  size = "medium",
  variant = "soft",
  shape = "pill",
  dot = false,
  color = "default",
  closable = false,
  onClose,
  onClick,
  disabled = false,
  children,
  style,
  ...props
}: TagProps) {
  const named = color !== "default" ? PALETTE[color as Exclude<TagColor, "default">] : undefined;
  const isCustomHex = !named && color !== "default";
  const presetSize = typeof size === "number" ? "medium" : size;

  const vars = {
    "--tag-color": isCustomHex ? color : (named?.base ?? "var(--star-fg-2)"),
    "--tag-bg": isCustomHex
      ? `color-mix(in oklab, ${color} 14%, transparent)`
      : (named?.softBg ?? "var(--star-surface-2)"),
    "--tag-fg": isCustomHex
      ? `color-mix(in oklab, ${color} 70%, black)`
      : (named?.softFg ?? "var(--star-fg-2)"),
    "--tag-border": isCustomHex
      ? `color-mix(in oklab, ${color} 45%, transparent)`
      : (named?.base ?? "var(--star-border)"),
    ...style,
  } as CSSProperties;

  const interactive = Boolean(onClick) && !disabled;

  function handleClick(event: MouseEvent<HTMLElement>) {
    if (disabled) return;
    onClick?.(event);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!interactive) return;
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    handleClick(event as unknown as MouseEvent<HTMLElement>);
  }

  function handleClose(event: MouseEvent<HTMLElement>) {
    // 先阻止冒泡：禁用状态下也不应该触发整枚点击
    event.stopPropagation();
    if (disabled) return;
    onClose?.(event);
  }

  return (
    <span
      data-star-tag=""
      data-star-motion=""
      data-shape={shape}
      data-dot={String(dot)}
      data-variant={variant}
      data-size={String(size)}
      data-color={color}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-disabled={disabled || undefined}
      onClick={interactive ? handleClick : undefined}
      onKeyDown={handleKeyDown}
      style={{ ...vars, ...customSizeStyle(size), ...style }}
      className={cn(
        "inline-flex select-none items-center whitespace-nowrap border-[1.5px] font-semibold leading-none",
        shape === "pill" ? "rounded-[var(--star-radius-full)]" : "rounded-[var(--star-radius-sm)]",
        "transition-[background-color,border-color,color,transform,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        SIZE_CLASS[presetSize],
        variant === "solid" &&
          "border-[var(--tag-border)] bg-[var(--tag-bg)] text-[var(--tag-fg)]",
        variant === "soft" && "border-transparent bg-[var(--tag-bg)] text-[var(--tag-fg)]",
        variant === "outlined" &&
          "border-[var(--tag-color)] bg-transparent text-[var(--tag-color)]",
        variant === "dashed" &&
          "border-dashed border-[var(--tag-color)] bg-transparent text-[var(--tag-color)]",
        interactive &&
          "cursor-pointer hover:-translate-y-px hover:shadow-[0_2px_6px_rgb(0_0_0/0.12)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          data-star-tag-dot=""
          className="size-1.5 shrink-0 rounded-full bg-current"
        />
      ) : null}
      <span className="text-inherit">{children}</span>
      {closable ? (
        <button
          type="button"
          aria-label="关闭"
          disabled={disabled}
          onClick={handleClose}
          className={cn(
            "-mr-1 ml-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full",
            "bg-black/[0.06] text-inherit transition-colors duration-[var(--star-duration-fast)]",
            "hover:bg-black/[0.18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
            "disabled:cursor-not-allowed disabled:opacity-50",
          )}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="size-2.5">
            <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
      ) : null}
    </span>
  );
}

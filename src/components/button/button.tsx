import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Spinner } from "../spinner";

/** 按钮外观变体；通过 data 属性暴露，便于使用方做二次覆盖 */
export const buttonVariants = cva(
  [
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-medium",
    "rounded-[var(--star-radius-sm)]",
    "transition-[background-color,border-color,color,box-shadow,transform]",
    "duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
    "disabled:pointer-events-none disabled:opacity-50",
    "active:scale-[0.98]",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--star-primary)] text-[var(--star-primary-fg)] hover:bg-[var(--star-primary-hover)]",
        secondary:
          "bg-[var(--star-surface-2)] text-[var(--star-fg)] hover:bg-[var(--star-surface-3)]",
        outline:
          "border border-[var(--star-border-strong)] bg-transparent text-[var(--star-fg)] hover:bg-[var(--star-surface-2)]",
        ghost:
          "bg-transparent text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
        danger:
          "bg-[var(--star-danger)] text-[var(--star-danger-fg)] hover:bg-[var(--star-danger-hover)]",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-5 text-base",
        icon: "size-10",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: { variant: "primary", size: "md", fullWidth: false },
  },
);

/** 按钮属性 */
export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** 加载态：禁用交互并前置转圈，保留原宽度不跳动 */
  loading?: boolean;
}

/**
 * 按钮
 * @param props 变体、尺寸、加载态与原生按钮属性
 * @returns 按钮元素
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, fullWidth, loading = false, disabled, type = "button", children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      disabled={Boolean(disabled) || loading}
      aria-busy={loading || undefined}
      data-star-motion=""
      {...props}
    >
      {loading ? <Spinner size="sm" label="加载中" /> : null}
      {children}
    </button>
  );
});

import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

/** 徽标变体 */
export const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-[var(--star-radius-full)] border px-2 py-0.5 text-xs font-medium leading-5",
  {
    variants: {
      variant: {
        neutral:
          "border-[var(--star-border)] bg-[var(--star-surface-2)] text-[var(--star-fg-2)]",
        primary:
          "border-transparent bg-[var(--star-primary-soft)] text-[var(--star-primary)]",
        success:
          "border-transparent bg-[var(--star-success-soft)] text-[var(--star-success)]",
        warning:
          "border-transparent bg-[var(--star-warning-soft)] text-[var(--star-warning)]",
        danger: "border-transparent bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
        outline: "border-[var(--star-border-strong)] bg-transparent text-[var(--star-fg-2)]",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

/** 徽标属性 */
export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

/**
 * 徽标
 * @param props 变体与原生 span 属性
 * @returns span 元素
 */
export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

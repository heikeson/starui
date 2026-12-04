import type { LabelHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/** 标签属性 */
export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

/**
 * 表单标签
 * 只负责字重与颜色；与控件的关联靠 htmlFor，由使用方保证 id 一致。
 * @param props 原生 label 属性
 * @returns label 元素
 */
export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn(
        "text-xs font-medium text-[var(--star-fg-2)]",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

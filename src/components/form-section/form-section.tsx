/**
 * @file 表单分段
 * @description 为较长表单提供带标题、说明与右侧操作区的分段容器；可选卡片外观，
 *              与 Form / FormItem 组合使用，避免每个后台页面重复写标题层级与间距。
 * @created 2026-12-11 10:00
 * @updated 2026-12-11 10:00
 */
import type { ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { cn } from "../../lib/cn";
import { REDUCED_FADE, SPRING_SOFT } from "../../lib/motion";

/** 表单分段外观 */
export type FormSectionVariant = "plain" | "card";

/** 表单分段属性 */
export interface FormSectionProps extends Omit<HTMLMotionProps<"section">, "title"> {
  /** 分段标题 */
  title: ReactNode;
  /** 分段说明 */
  description?: ReactNode;
  /** 标题右侧操作区 */
  extra?: ReactNode;
  /** 外观：plain 无容器，card 使用表面与描边，默认 plain */
  variant?: FormSectionVariant;
  /** 是否播放入场动画，默认 true；减弱动效下自动降级为淡入 */
  animated?: boolean;
  /** 分段内容 */
  children?: ReactNode;
}

/**
 * 表单分段
 * @param props 标题、说明、操作区、外观与内容
 * @returns 分段容器
 */
export function FormSection({
  title,
  description,
  extra,
  variant = "plain",
  animated = true,
  className,
  children,
  ...props
}: FormSectionProps) {
  const reduce = useReducedMotion();

  return (
    <motion.section
      data-star-form-section=""
      data-variant={variant}
      data-star-motion=""
      initial={reduce || !animated ? false : { opacity: 0, y: 6 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={reduce ? REDUCED_FADE : SPRING_SOFT}
      className={cn(
        "flex flex-col gap-3",
        variant === "card" &&
          "rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4",
        className,
      )}
      {...props}
    >
      <div data-star-form-section-header="" className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h3 className="text-sm font-semibold text-[var(--star-fg)]">{title}</h3>
          {description ? (
            <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">{description}</p>
          ) : null}
        </div>
        {extra ? <div className="shrink-0">{extra}</div> : null}
      </div>
      <div data-star-form-section-body="" className="flex flex-col gap-3">
        {children}
      </div>
    </motion.section>
  );
}

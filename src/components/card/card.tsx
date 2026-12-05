"use client";

import type { HTMLAttributes, ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";
import { cn } from "../../lib/cn";
import { SPRING_SOFT } from "../../lib/motion";

/** 卡片外观 */
export type CardVariant = "default" | "outline" | "ghost";

/** 卡片容器属性 */
export interface CardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  /** 外观：默认带阴影、描边、幽灵 */
  variant?: CardVariant;
  /** 可点击态：悬停上浮并加深阴影，键盘聚焦时带焦点环 */
  interactive?: boolean;
  children?: ReactNode;
}

const VARIANT_CLASS: Record<CardVariant, string> = {
  default:
    "border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
  outline: "border border-[var(--star-border-strong)] bg-transparent",
  ghost: "border border-transparent bg-[var(--star-surface-2)]",
};

/**
 * 卡片容器
 * 内边距统一走 `--star-card-pad`，想在某处更紧凑或更宽松只改这个变量即可。
 * `interactive` 时上浮由 motion 弹簧驱动，指针在中途离开也会平滑收住。
 * @param props 外观、可点击态与原生 div 属性
 * @returns 卡片元素
 */
export function Card({ className, variant = "default", interactive = false, ...props }: CardProps) {
  const reduce = useReducedMotion();
  const reactive = interactive && !reduce;

  return (
    <motion.div
      {...props}
      whileHover={reactive ? { y: -3 } : undefined}
      whileTap={reactive ? { scale: 0.985 } : undefined}
      transition={SPRING_SOFT}
      data-star-motion={interactive ? "" : undefined}
      className={cn(
        "overflow-hidden rounded-[var(--star-radius-lg)] text-[var(--star-fg)]",
        VARIANT_CLASS[variant],
        interactive && [
          "transition-[box-shadow,border-color] duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
          "hover:border-[var(--star-border-strong)] hover:shadow-[var(--star-shadow-pop)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        ],
        className,
      )}
    />
  );
}

/**
 * 卡片头部
 * @param props 原生 div 属性
 * @returns 头部容器
 */
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col gap-1.5 p-[var(--star-card-pad)]", className)} {...props} />
  );
}

/**
 * 卡片标题
 * @param props 原生 h3 属性
 * @returns 标题元素
 */
export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-base font-semibold leading-snug text-[var(--star-fg)]", className)}
      {...props}
    />
  );
}

/**
 * 卡片描述
 * @param props 原生 p 属性
 * @returns 描述段落
 */
export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-[var(--star-fg-2)]", className)} {...props} />;
}

/**
 * 卡片主体
 * @param props 原生 div 属性
 * @returns 主体容器
 */
export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("px-[var(--star-card-pad)] pb-[var(--star-card-pad)]", className)} {...props} />
  );
}

/**
 * 卡片底部
 * @param props 原生 div 属性
 * @returns 底部容器
 */
export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center gap-2 px-[var(--star-card-pad)] pb-[var(--star-card-pad)]", className)}
      {...props}
    />
  );
}

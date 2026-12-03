import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

/**
 * 卡片容器
 * @param props 原生 div 属性
 * @returns 卡片元素
 */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)]",
        "text-[var(--star-fg)] shadow-[var(--star-shadow-card)]",
        className,
      )}
      {...props}
    />
  );
}

/**
 * 卡片头部
 * @param props 原生 div 属性
 * @returns 头部容器
 */
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1.5 p-5", className)} {...props} />;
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
 * @returns 描述元素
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
  return <div className={cn("px-5 pb-5", className)} {...props} />;
}

/**
 * 卡片底部
 * @param props 原生 div 属性
 * @returns 底部容器
 */
export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center gap-2 px-5 pb-5", className)} {...props} />;
}

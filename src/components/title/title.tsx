import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 标题属性 */
export interface TitleProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** 标题正文 */
  title: ReactNode;
  /** 上方小字（分类 / 编号） */
  eyebrow?: string;
  /** 标题下方说明 */
  description?: ReactNode;
  /** 语义标题层级，默认 h2 */
  as?: "h1" | "h2" | "h3";
  /** 尺寸，默认 md */
  size?: "sm" | "md" | "lg";
  /** 底部细分隔线 */
  divider?: boolean;
}

const SIZE_CLASS = {
  sm: { title: "text-base", eyebrow: "text-[10px]" },
  md: { title: "text-lg", eyebrow: "text-[11px]" },
  lg: { title: "text-[26px]", eyebrow: "text-xs" },
} as const;

/**
 * 标题
 * 三段结构：上方小字 + 主标题 + 说明，可选底部细线。
 * 只做排版，不承载交互；层级用 `as` 指定，保证文档大纲正确。
 * @param props 标题、小字、说明与尺寸
 * @returns 标题区块
 */
export function Title({
  className,
  title,
  eyebrow,
  description,
  as: Tag = "h2",
  size = "md",
  divider = false,
  children,
  ...props
}: TitleProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1",
        divider && "border-b border-[var(--star-border)] pb-3",
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <span
          className={cn(
            "font-medium uppercase tracking-[0.18em] text-[var(--star-fg-3)]",
            SIZE_CLASS[size].eyebrow,
          )}
        >
          {eyebrow}
        </span>
      ) : null}

      <Tag className={cn("font-semibold tracking-tight text-[var(--star-fg)]", SIZE_CLASS[size].title)}>
        {title}
      </Tag>

      {description ? (
        <p className="text-sm leading-relaxed text-[var(--star-fg-2)]">{description}</p>
      ) : null}

      {children}
    </div>
  );
}

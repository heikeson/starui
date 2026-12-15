import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { isCustomSize } from "../../lib/control-size";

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
  /** 尺寸：预设档位或任意 px 标题字号，默认 md */
  size?: "sm" | "md" | "lg" | number;
  /** 对齐，默认 left */
  align?: "left" | "center" | "right";
  /** 字重，默认 semibold */
  weight?: "normal" | "medium" | "semibold";
  /** 单行截断 */
  truncate?: boolean;
  /** 标题右侧槽位 */
  extra?: ReactNode;
  /** 底部细分隔线 */
  divider?: boolean;
}

type TitlePreset = "sm" | "md" | "lg";

const SIZE_CLASS: Record<TitlePreset, { title: string; eyebrow: string }> = {
  sm: { title: "text-base", eyebrow: "text-star-2xs" },
  md: { title: "text-lg", eyebrow: "text-star-xs" },
  lg: { title: "text-star-2xl", eyebrow: "text-xs" },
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
  align = "left",
  weight = "semibold",
  truncate = false,
  extra,
  divider = false,
  children,
  style,
  ...props
}: TitleProps) {
  const preset = typeof size === "number" ? undefined : size;
  const titleStyle = isCustomSize(size) ? { fontSize: `${size}px` } : undefined;
  const eyebrowStyle = isCustomSize(size)
    ? { fontSize: `${Math.max(10, Math.round(size * 0.55))}px` }
    : undefined;
  return (
    <div
      data-star-title=""
      data-size={String(size)}
      data-align={align}
      style={style}
      className={cn(
        "flex flex-col gap-1",
        align === "center" && "items-center text-center",
        align === "right" && "items-end text-right",
        divider && "border-b border-[var(--star-border)] pb-3",
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <span
          className={cn(
            "font-medium uppercase tracking-[0.18em] text-[var(--star-fg-3)]",
            preset && SIZE_CLASS[preset].eyebrow,
          )}
          style={eyebrowStyle}
        >
          {eyebrow}
        </span>
      ) : null}

      <div className={cn("flex w-full items-center gap-3", align === "center" && "justify-center", align === "right" && "justify-end")}>
        <Tag
          className={cn(
            "tracking-tight text-[var(--star-fg)]",
            weight === "normal" && "font-normal",
            weight === "medium" && "font-medium",
            weight === "semibold" && "font-semibold",
            truncate && "min-w-0 truncate",
            preset && SIZE_CLASS[preset].title,
          )}
          style={titleStyle}
        >
          {title}
        </Tag>
        {extra ? <div className="shrink-0">{extra}</div> : null}
      </div>

      {description ? (
        <p className={cn("text-sm leading-relaxed text-[var(--star-fg-2)]", truncate && "w-full truncate")}>
          {description}
        </p>
      ) : null}

      {children}
    </div>
  );
}

"use client";

import { useEffect, useState, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

const SIZE_CLASS = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
} as const;

/** 头像属性 */
export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** 图片地址；加载失败自动降级为文字 */
  src?: string;
  /** 替代文本，同时作为降级文字的来源 */
  alt?: string;
  /** 尺寸 */
  size?: keyof typeof SIZE_CLASS;
}

/**
 * 头像
 * @param props 图片、替代文本、尺寸
 * @returns 头像元素（图片或首字降级）
 */
export function Avatar({ className, src, alt = "", size = "md", ...props }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const showImage = Boolean(src) && !failed;
  const fallback = alt.trim().slice(0, 1).toUpperCase() || "?";

  // 换图后重新走一遍淡入；失败态也一并复位
  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  return (
    <span
      className={cn(
        "inline-grid place-items-center overflow-hidden rounded-[var(--star-radius-full)]",
        "bg-[var(--star-surface-2)] text-[var(--star-fg-2)] font-medium",
        SIZE_CLASS[size],
        className,
      )}
      {...props}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          data-star-motion=""
          className={cn(
            "size-full object-cover",
            "transition-opacity duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
            loaded ? "opacity-100" : "opacity-0",
          )}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      ) : (
        <span aria-hidden={alt ? undefined : true}>{fallback}</span>
      )}
    </span>
  );
}

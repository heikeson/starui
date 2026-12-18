"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 图片尺寸预设，或直接给 px 宽度 */
export type ImageSize = "xs" | "sm" | "md" | "lg" | "xl" | "full" | (number & {});

/** 灯箱中的一张图片 */
export interface ImageLightboxItem {
  /** 图片地址 */
  src: string;
  /** 替代文本，同时作为该图的名称 */
  alt: string;
  /** 该图独有的补充说明 */
  caption?: ReactNode;
}

/** 图片属性 */
export interface ImageProps {
  /** 地址 */
  src: string;
  /** 替代文本，同时作为灯箱的名称 */
  alt: string;
  /** 宽度；数字按 px，字符串可传任意 CSS 长度 */
  width?: number | string;
  /** 高度；数字按 px，字符串可传任意 CSS 长度 */
  height?: number | string;
  /** 常用宽度预设或任意 px 宽度；显式 width 时以 width 为准 */
  size?: ImageSize;
  /** 填充方式，默认 cover */
  fit?: "cover" | "contain";
  /** 点击放大预览，默认 false */
  preview?: boolean;
  /** 灯箱内说明文案，默认只显示 alt */
  previewCaption?: ReactNode;
  /** 多图预览集合；提供后灯箱可左右切换 */
  previewImages?: readonly ImageLightboxItem[];
  /** 在多图预览中的起始下标，默认 0 */
  previewIndex?: number;
  /** 圆角，默认跟随 `--star-radius-lg` */
  radius?: string;
  /** 外观：无边框 / 标准边框 / 印章式双层边 */
  variant?: "plain" | "frame" | "stamp";
  /** 宽高比，如 `16 / 9`；未给宽高时生效 */
  ratio?: string | number;
  /** 失败占位槽位 */
  fallback?: ReactNode;
  /** 悬停放大倍数，默认 1（不放大） */
  zoom?: number;
  /** 追加到图片节点的类名 */
  className?: string;
}

/** 灯箱属性 */
export interface ImageLightboxProps {
  /** 是否打开 */
  open: boolean;
  /** 开关回调 */
  onOpenChange: (open: boolean) => void;
  /** 单图地址；与 `images` 二选一 */
  src?: string;
  /** 单图说明与无障碍名称 */
  alt?: string;
  /** 单图补充说明 */
  caption?: ReactNode;
  /** 多图集合；优先于 `src`，传入后开启左右切换 */
  images?: readonly ImageLightboxItem[];
  /** 受控下标 */
  index?: number;
  /** 非受控初始下标，默认 0 */
  defaultIndex?: number;
  /** 切换图片回调 */
  onIndexChange?: (index: number) => void;
  /** 追加到灯箱根节点的类名 */
  className?: string;
}

const SIZE_CLASS: Record<ImageSize, string> = {
  xs: "w-24",
  sm: "w-32",
  md: "w-44",
  lg: "w-64",
  xl: "w-80",
  full: "w-full",
};

import { ImageLightbox } from "./image-lightbox";

export { ImageLightbox } from "./image-lightbox";

/**
 * 图片
 * 加载完成后淡入，失败时给出内置占位；`width` / `height` / `size` 均可调整缩略图尺寸。
 * 开启 `preview` 后点击进入新灯箱，支持缩放、拖拽与键盘关闭。
 * @param props 地址、尺寸、填充方式与预览开关
 * @returns 图片元素
 */
export function Image({
  src,
  alt,
  width,
  height,
  size,
  fit = "cover",
  preview = false,
  previewCaption,
  previewImages,
  previewIndex = 0,
  radius,
  variant = "frame",
  ratio,
  fallback,
  zoom = 1,
  className,
}: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  // 缓存命中的图片可能在 React 挂上 onLoad 之前就已经 complete，补一次状态检查
  useEffect(() => {
    const node = imageRef.current;
    if (node?.complete && node.naturalWidth > 0) setLoaded(true);
  }, [src]);

  const frameStyle = {
    width: width ?? (typeof size === "number" ? `${size}px` : undefined),
    height,
    maxWidth: "100%",
    aspectRatio: !width && !height ? ratio : undefined,
    borderRadius: radius ?? "var(--star-radius-lg)",
  };

  const media = failed ? (
    <span className="grid h-full w-full place-items-center bg-[var(--star-surface-2)] text-[var(--star-fg-3)]">
      {fallback ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="size-6"
        >
          <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
          <path d="m4 16 4.5-4.5 3.5 3.5 3-2.5L20 16" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  ) : (
    <>
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        data-star-motion=""
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={cn(
          "h-full w-full",
          fit === "cover" ? "object-cover" : "object-contain",
          "will-change-[opacity,scale]",
          "transition-[opacity,scale] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
          loaded ? "scale-100 opacity-100" : "scale-[1.02] opacity-0",
        )}
        style={{ "--star-image-zoom": zoom } as CSSProperties}
        draggable={false}
      />
      <span
        aria-hidden="true"
        data-star-skeleton=""
        data-star-motion=""
        data-animated={String(!loaded)}
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
          loaded ? "opacity-0" : "opacity-100",
        )}
      />
    </>
  );

  const frameClass = cn(
    "group/image relative overflow-hidden bg-[var(--star-surface-2)]",
    size && typeof size !== "number" && !width && SIZE_CLASS[size],
    variant === "plain" && "border-0 shadow-none",
    variant === "frame" && "border border-[var(--star-border)] shadow-[var(--star-shadow-card)]",
    variant === "stamp" &&
      "border-2 border-[var(--star-surface)] shadow-[0_0_0_1px_var(--star-border-strong),var(--star-shadow-card)]",
    zoom !== 1 && "hover:[&_img]:scale-[var(--star-image-zoom)]",
    className,
  );

  return (
    <>
      {preview ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`放大查看：${alt}`}
          aria-haspopup="dialog"
          data-star-image=""
          data-preview="true"
          data-variant={variant}
          style={frameStyle}
          className={cn(frameClass, "block cursor-zoom-in touch-manipulation")}
        >
          {media}
        </button>
      ) : failed ? (
        // 加载失败时没有 <img> 兜底语义，这里补一个可读的 img 角色
        <span
          style={frameStyle}
          data-star-image=""
          data-variant={variant}
          className={cn(frameClass, "block")}
          role="img"
          aria-label={alt}
        >
          {media}
        </span>
      ) : (
        <span style={frameStyle} data-star-image="" className={cn(frameClass, "block")}>
          {media}
        </span>
      )}

      {preview ? (
        <ImageLightbox
          open={open}
          onOpenChange={setOpen}
          src={src}
          alt={alt}
          caption={previewCaption}
          images={previewImages}
          defaultIndex={previewIndex}
        />
      ) : null}
    </>
  );
}

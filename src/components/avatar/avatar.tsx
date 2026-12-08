"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

/** 预设尺寸 */
export type AvatarSize = "small" | "middle" | "large";

/** 形状 */
export type AvatarShape = "circle" | "square";

/** 在线状态 */
export type AvatarStatus = "online" | "away" | "offline" | "busy";

const PRESET_SIZE: Record<AvatarSize, number> = { small: 32, middle: 40, large: 48 };
const PRESET_FONT: Record<AvatarSize, number> = { small: 14, middle: 16, large: 20 };

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** 头像属性 */
export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, "onError" | "children"> {
  /** 图片地址；失败（且 onError 未返回 false）时回退到 icon / 文字 */
  src?: string;
  /** 替代文本 */
  alt?: string;
  /** 预设档位或任意像素直径 */
  size?: AvatarSize | number;
  /** 形状，默认 circle；square 为 8px 圆角 */
  shape?: AvatarShape;
  /** 占位图标，优先级高于 children */
  icon?: ReactNode;
  /** 文字与边界的间距（px），参与缩放计算，默认 4 */
  gap?: number;
  /** 右下角在线状态 */
  status?: AvatarStatus;
  /** 右下角自定义徽标槽位，优先于 status */
  badge?: ReactNode;
  /** 图片失败回调；返回 false 可阻止回退 */
  onError?: () => boolean | void;
  /** 文字或图标 */
  children?: ReactNode;
}

/**
 * 头像
 * 与参考实现对齐：三档 32 / 40 / 48，字号 14 / 16 / 20；传数字时按 `max(12, round(px * 0.4))` 算字号。
 * 内容优先级：图片 → `icon` → 图标型 children → 文字；文字超宽时按 `(px - gap*2) / 文字宽` 等比缩小，
 * 在 layout 阶段同步测量，不会先渲染一次再跳。
 * @param props 图片、尺寸、形状、图标与失败回调
 * @returns 头像元素
 */
function AvatarBase({
  className,
  src,
  alt,
  size = "middle",
  shape = "circle",
  icon,
  gap = 4,
  status,
  badge,
  onError,
  children,
  style,
  ...props
}: AvatarProps) {
  const px = typeof size === "number" ? size : PRESET_SIZE[size];
  const fontPx = typeof size === "number" ? Math.max(12, Math.round(px * 0.4)) : PRESET_FONT[size];
  const textRef = useRef<HTMLSpanElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [scale, setScale] = useState(1);

  const showImage = Boolean(src) && loaded && !failed;
  const firstChild = Children.toArray(children)[0];
  // 函数组件或带 type 的元素视为图标
  const isIconChild = isValidElement(firstChild) && typeof firstChild.type === "function";
  const hasChildren = Children.count(children) > 0 && !isIconChild;
  // 没写 children 但给了 alt 时，用 alt 首字兜底，避免失败态只剩一个空圆
  const fallbackText = !hasChildren && alt ? alt.trim().slice(0, 1).toUpperCase() : null;
  const hasText = hasChildren || Boolean(fallbackText);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  // 缓存图片可能在 onLoad 绑定前就 complete；补一次检查，避免一直停在占位层
  useEffect(() => {
    const node = imageRef.current;
    if (node?.complete && node.naturalWidth > 0) setLoaded(true);
  }, [src]);

  // 文字超宽时等比缩小；只对文字分支生效
  useIsoLayoutEffect(() => {
    if (!hasText) return;
    const el = textRef.current;
    if (!el) return;
    const textWidth = el.offsetWidth;
    const available = px - gap * 2;
    setScale(textWidth > available && available > 0 ? available / textWidth : 1);
  }, [children, hasText, gap, px]);

  function handleError() {
    const canFallback = onError?.() !== false;
    if (canFallback) setFailed(true);
  }

  const sizeStyle: CSSProperties = {
    width: px,
    height: px,
    lineHeight: `${px}px`,
    fontSize: fontPx,
    ...style,
  };

  return (
    <span
      data-star-avatar=""
      data-star-motion=""
      data-shape={shape}
      data-status={status}
      style={sizeStyle}
      className={cn(
        "relative inline-grid shrink-0 place-items-center",
        "bg-[var(--star-surface-2)] text-[var(--star-fg-2)] font-medium",
        shape === "circle" ? "rounded-[var(--star-radius-full)]" : "rounded-[var(--star-radius-sm)]",
        className,
      )}
      {...props}
    >
      <span
        data-star-avatar-media=""
        className="absolute inset-0 inline-grid place-items-center overflow-hidden rounded-[inherit]"
      >
        {src && !failed ? (
          <img
            ref={imageRef}
            src={src}
            alt={alt ?? ""}
            onLoad={() => setLoaded(true)}
            onError={handleError}
            className={cn(
              "size-full object-cover",
              "transition-opacity duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
              showImage ? "opacity-100" : "opacity-0",
            )}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        ) : null}

        {!showImage ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 inline-grid place-items-center"
            style={{ fontSize: Math.round(px * 0.5) }}
          >
            {icon ??
              (isIconChild ? firstChild : hasText ? null : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-full">
                  <circle cx="12" cy="8.5" r="3.5" />
                  <path d="M4.5 20c1.2-3.4 4-5 7.5-5s6.3 1.6 7.5 5" strokeLinecap="round" />
                </svg>
              ))}
          </span>
        ) : null}

        {!showImage && hasText ? (
          <span
            ref={textRef}
            aria-hidden={alt ? undefined : true}
            className="relative whitespace-nowrap"
            style={{ fontSize: scale < 1 ? fontPx * scale : fontPx }}
          >
            {hasChildren ? children : fallbackText}
          </span>
        ) : null}

        {!src && !hasText && !icon && !isIconChild ? (
          <span className="sr-only">avatar</span>
        ) : null}
      </span>

      {badge ? (
        <span className="absolute bottom-0 right-0 z-10 translate-x-1/4 translate-y-1/4">
          {badge}
        </span>
      ) : status ? (
        <span
          aria-label={`状态：${status}`}
          data-star-avatar-status=""
          className={cn(
            "absolute bottom-0 right-0 z-10 size-[28%] min-h-2 min-w-2 rounded-full ring-2 ring-[var(--star-bg)]",
            status === "online" && "bg-[var(--star-success)]",
            status === "away" && "bg-[var(--star-warning)]",
            status === "busy" && "bg-[var(--star-danger)]",
            status === "offline" && "bg-[var(--star-fg-3)]",
          )}
        />
      ) : null}
    </span>
  );
}

/** 头像组属性 */
export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** 成员 */
  children: ReactNode;
  /** 最多显示几个，超出折叠为 +N（0 / 不传表示不折叠） */
  maxCount?: number;
  /** 折叠节点自定义样式 */
  maxStyle?: CSSProperties;
  /** 下发给未显式指定尺寸的成员 */
  size?: AvatarSize | number;
  /** 下发给未显式指定形状的成员 */
  shape?: AvatarShape;
  /** 重叠间距（px），默认 8 */
  gap?: number;
}

/**
 * 头像组
 * 与参考实现一致：用 `cloneElement` 把 `size` / `shape` 下发给**没有显式指定**的成员（子级优先），
 * 成员按 `gap` 叠放，超出 `maxCount` 的数量作为最后一枚 `+N`。
 * @param props 成员、上限、下发的尺寸与形状
 * @returns 头像组
 */
export function AvatarGroup({
  className,
  children,
  maxCount,
  maxStyle,
  size,
  shape,
  gap = 8,
  style,
  ...props
}: AvatarGroupProps) {
  const kids = Children.toArray(children) as ReactElement<AvatarProps>[];
  const collapsed = Boolean(maxCount && maxCount > 0 && kids.length > maxCount);
  const shown = collapsed ? kids.slice(0, maxCount) : kids;
  const rest = collapsed ? kids.length - (maxCount as number) : 0;
  const inheritedSize = shown[0]?.props?.size;
  const overflowPx =
    typeof size === "number"
      ? size
      : size
        ? PRESET_SIZE[size]
        : typeof inheritedSize === "number"
          ? inheritedSize
          : inheritedSize
            ? PRESET_SIZE[inheritedSize]
            : PRESET_SIZE.middle;

  const decorated = shown.map((kid, index) => {
    if (!isValidElement(kid)) return kid;
    const own = kid.props as AvatarProps;
    const injected: Partial<AvatarProps> = {};
    if (size !== undefined && own.size === undefined) injected.size = size;
    if (shape !== undefined && own.shape === undefined) injected.shape = shape;
    const cloned = Object.keys(injected).length ? cloneElement(kid, injected) : kid;
    return (
      <span key={index} className={cn(index > 0 && "-ml-[var(--star-avatar-gap)]")}>
        {cloned}
      </span>
    );
  });

  return (
    <div
      data-star-avatar-group=""
      style={{ "--star-avatar-gap": `${gap}px`, ...style } as CSSProperties}
      className={cn("flex items-center", className)}
      {...props}
    >
      {decorated}
      {rest > 0 ? (
        <span
          aria-label={`还有 ${rest} 个`}
          style={{
            width: overflowPx,
            height: overflowPx,
            fontSize: Math.max(11, Math.round(overflowPx * 0.3)),
            ...maxStyle,
          }}
          className={cn(
            "-ml-[var(--star-avatar-gap)] inline-grid place-items-center rounded-[var(--star-radius-full)]",
            "bg-[var(--star-surface-2)] text-xs font-medium text-[var(--star-fg-2)] ring-2 ring-[var(--star-bg)]",
          )}
        >
          +{rest}
        </span>
      ) : null}
    </div>
  );
}

/**
 * 头像（附带 `Avatar.Group` 静态属性，支持 `<Avatar.Group>` 写法）
 */
export const Avatar = Object.assign(AvatarBase, { Group: AvatarGroup });

"use client";

import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { useIconRuntime, type StarIconGlyph } from "./icon-pack";

/** 内置 SVG 图标名称 */
export const ICON_NAMES = [
  "activity",
  "alert",
  "arrow-down",
  "arrow-left",
  "arrow-right",
  "arrow-up",
  "calendar",
  "check",
  "check-circle",
  "chevron-down",
  "chevron-left",
  "chevron-right",
  "chevron-up",
  "clock",
  "close",
  "copy",
  "external-link",
  "heart",
  "home",
  "info",
  "menu",
  "minus",
  "moon",
  "plus",
  "search",
  "settings",
  "sparkles",
  "star",
  "sun",
  "trash",
  "user",
  "warning",
] as const;

/** 内置 SVG 图标名称 */
export type IconName = (typeof ICON_NAMES)[number];

/** 图标尺寸 */
export type IconSize = 14 | 16 | 18 | 20 | 24;

/** 图标语气 */
export type IconTone = "current" | "primary" | "muted" | "danger" | "info";

/** 图标属性 */
export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  /** 内置或注册图标名称；自定义包也可写成 `pack:name` */
  name?: IconName | `${string}:${string}` | (string & {});
  /** 指定注册图标包；优先级高于材质包字形与内置图标 */
  pack?: string;
  /** 尺寸，默认 16 */
  size?: IconSize;
  /** 线宽，默认 1.8 */
  strokeWidth?: 1.5 | 1.8 | 2;
  /** 语气色 */
  tone?: IconTone;
  /** 旋转 */
  spin?: boolean;
  /** 无障碍名称；不传时视为装饰图标 */
  label?: string;
  /** 自定义 SVG 内容；优先于 name */
  children?: ReactNode;
}

const ICON_CONTENT: Record<IconName, ReactNode> = {
  activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  alert: (
    <>
      <path d="M12 3 2.8 19h18.4L12 3Z" />
      <path d="M12 9v4m0 3h.01" />
    </>
  ),
  "arrow-down": <path d="M12 5v14m-6-6 6 6 6-6" />,
  "arrow-left": <path d="M19 12H5m6 6-6-6 6-6" />,
  "arrow-right": <path d="M5 12h14m-6-6 6 6-6 6" />,
  "arrow-up": <path d="M12 19V5m6 6-6-6-6 6" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="2" />
      <path d="M7.5 3v4m9-4v4M3.5 10h17" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  "check-circle": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16.5 9" />
    </>
  ),
  "chevron-down": <path d="m6.5 9 5.5 5.5L17.5 9" />,
  "chevron-left": <path d="m14.5 6.5-5.5 5.5 5.5 5.5" />,
  "chevron-right": <path d="m9.5 6.5 5.5 5.5-5.5 5.5" />,
  "chevron-up": <path d="m6.5 15 5.5-5.5 5.5 5.5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>
  ),
  "external-link": (
    <>
      <path d="M13 5h6v6m0-6-9 9" />
      <path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </>
  ),
  heart: <path d="M20.3 5.7a5 5 0 0 0-7.1 0L12 6.9l-1.2-1.2a5 5 0 0 0-7.1 7.1l1.2 1.2L12 21l7.1-7 1.2-1.2a5 5 0 0 0 0-7.1Z" />,
  home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1V10Z" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5m0-8h.01" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  minus: <path d="M5 12h14" />,
  moon: <path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5 8.5 8.5 0 1 0 20.5 14.3Z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="m19.4 15 .1.1 1.2.9-1.2 2.1-1.4-.5a8 8 0 0 1-1.8 1l-.2 1.5h-2.5l-.3-1.5a8 8 0 0 1-1.8-1l-1.4.5-1.2-2.1 1.2-.9a7 7 0 0 1 0-2l-1.2-.9 1.2-2.1 1.4.5a8 8 0 0 1 1.8-1l.3-1.5h2.5l.2 1.5a8 8 0 0 1 1.8 1l1.4-.5 1.2 2.1-1.2.9a7 7 0 0 1 0 2Z" transform="translate(-1 -1) scale(.92)" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3Z" />
      <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" />
      <path d="m5 3 .7 1.8L7.5 5.5l-1.8.7L5 8l-.7-1.8-1.8-.7 1.8-.7L5 3Z" />
    </>
  ),
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16m-10 4v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  warning: (
    <>
      <path d="M12 3 2.8 19h18.4L12 3Z" />
      <path d="M12 9v4m0 3h.01" />
    </>
  ),
};

const TONE_CLASS: Record<IconTone, string> = {
  current: "text-current",
  primary: "text-[var(--star-primary)]",
  muted: "text-[var(--star-fg-3)]",
  danger: "text-[var(--star-danger)]",
  info: "text-[var(--star-info)]",
};

function isShapeGlyph(
  glyph: StarIconGlyph | undefined,
): glyph is { viewBox?: string; paths: { d: string; fill?: "none" | "currentColor"; stroke?: "none" | "currentColor"; strokeWidth?: number }[] } {
  return Boolean(
    glyph &&
      typeof glyph === "object" &&
      !Array.isArray(glyph) &&
      "paths" in glyph &&
      Array.isArray(glyph.paths),
  );
}

function renderGlyph(glyph: StarIconGlyph | undefined): ReactNode {
  if (isShapeGlyph(glyph)) {
    return glyph.paths.map((path, index) => (
      <path
        key={index}
        d={path.d}
        fill={path.fill ?? "none"}
        stroke={path.stroke ?? "currentColor"}
        strokeWidth={path.strokeWidth}
      />
    ));
  }
  return glyph as ReactNode;
}

/**
 * 图标
 * 统一 SVG 尺寸、线宽、颜色与旋转；只接受路径内容，不绑定图标库。
 * @param props 尺寸、线宽、语气与 SVG 内容
 * @returns 图标元素
 */
export function Icon({
  className,
  name,
  pack,
  size = 16,
  strokeWidth = 1.8,
  tone = "current",
  spin = false,
  label,
  children,
  ...props
}: IconProps) {
  const iconRuntime = useIconRuntime();
  const separator = name?.indexOf(":") ?? -1;
  const namedPack = separator > 0 ? name!.slice(0, separator) : undefined;
  const iconName = separator > 0 ? name!.slice(separator + 1) : name;
  const explicitPack = pack ?? namedPack;
  const customPack = explicitPack ? iconRuntime.packs.get(explicitPack) : undefined;
  const packGlyph = iconName ? customPack?.icons[iconName] : undefined;
  const surfaceGlyph = !explicitPack && iconName ? iconRuntime.surfaceIcons?.[iconName] : undefined;
  const builtinGlyph = iconName ? ICON_CONTENT[iconName as IconName] : undefined;
  const selectedGlyph = packGlyph ?? surfaceGlyph ?? builtinGlyph;
  const glyph = children ?? renderGlyph(selectedGlyph);
  const viewBox = isShapeGlyph(selectedGlyph) ? selectedGlyph.viewBox ?? "0 0 24 24" : "0 0 24 24";
  const source = children != null
    ? "custom"
    : packGlyph !== undefined
      ? "pack"
      : surfaceGlyph !== undefined
        ? "surface"
        : builtinGlyph !== undefined
          ? "builtin"
          : "missing";
  const resolvedPack = source === "pack"
    ? explicitPack
    : source === "surface"
      ? iconRuntime.surfaceId
      : source === "builtin"
        ? "builtin"
        : undefined;

  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-star-icon=""
      data-star-icon-name={iconName || undefined}
      data-star-icon-pack={resolvedPack}
      data-star-icon-style={iconRuntime.surfaceStyle}
      data-star-icon-source={source}
      data-star-motion=""
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        spin && "animate-spin",
        TONE_CLASS[tone],
        className,
      )}
      {...props}
    >
      <svg
        viewBox={viewBox}
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {glyph}
      </svg>
    </span>
  );
}

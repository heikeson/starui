"use client";

import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { BUILTIN_ICON_GLYPHS } from "./builtin-glyphs";
import {
  isStarIconGlyphReference,
  useIconRuntime,
  type StarIconGlyph,
} from "./icon-pack";

/** 内置 SVG 图标名称 */
export const ICON_NAMES = [
  "activity",
  "alert",
  "arrow-down",
  "arrow-left",
  "arrow-right",
  "arrow-up",
  "bookmark",
  "calendar",
  "check",
  "check-circle",
  "chevron-down",
  "chevron-left",
  "chevron-right",
  "chevron-up",
  "clock",
  "close",
  "code",
  "copy",
  "download",
  "edit",
  "external-link",
  "eye",
  "eye-off",
  "file",
  "filter",
  "folder",
  "globe",
  "heart",
  "home",
  "image",
  "info",
  "layers",
  "link",
  "lock",
  "mail",
  "map-pin",
  "menu",
  "minus",
  "moon",
  "pause",
  "phone",
  "play",
  "plus",
  "refresh",
  "save",
  "search",
  "send",
  "settings",
  "share",
  "shield",
  "sparkles",
  "star",
  "sun",
  "terminal",
  "thumbs-down",
  "thumbs-up",
  "trash",
  "unlock",
  "upload",
  "user",
  "volume",
  "volume-x",
  "warning",
  "zap",
] as const;

/** 内置 SVG 图标名称 */
export type IconName = (typeof ICON_NAMES)[number];

/** 图标尺寸：预设档位或任意 px */
export type IconSize = 14 | 16 | 18 | 20 | 24 | (number & {});

/** 图标语气 */
export type IconTone = "current" | "primary" | "muted" | "danger" | "info";

/** 图标属性 */
export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  /** 内置或注册图标名称；自定义包也可写成 `pack:name` */
  name?: IconName | `${string}:${string}` | (string & {});
  /** 指定注册图标包；优先级高于材质包字形与内置图标 */
  pack?: string;
  /** 尺寸：预设档位或任意 px，默认 16 */
  size?: IconSize;
  /** 线宽，默认 1.8 */
  strokeWidth?: 1.5 | 1.8 | 2;
  /** 语气色 */
  tone?: IconTone;
  /** 旋转 */
  spin?: boolean;
  /** 无障碍名称；不传时视为装饰图标 */
  label?: string;
  /** 字体图标模式：提供后按该 className 渲染 `<i>`（如自托管 FontAwesome 的 `fa-solid fa-xxx`），不再渲染 SVG */
  font?: string;
  /** 自定义 SVG 内容；优先于 name */
  children?: ReactNode;
}

const TONE_CLASS: Record<IconTone, string> = {
  current: "text-current",
  primary: "text-[var(--star-primary)]",
  muted: "text-[var(--star-fg-3)]",
  danger: "text-[var(--star-danger)]",
  info: "text-[var(--star-info)]",
};

const ICON_BASE_CLASS = "inline-flex shrink-0 items-center justify-center";
const TONE_STILL_CLASS = Object.fromEntries(
  (Object.keys(TONE_CLASS) as IconTone[]).map((tone) => [
    tone,
    cn(ICON_BASE_CLASS, TONE_CLASS[tone]),
  ]),
) as Record<IconTone, string>;
const TONE_SPIN_CLASS = Object.fromEntries(
  (Object.keys(TONE_CLASS) as IconTone[]).map((tone) => [
    tone,
    cn(ICON_BASE_CLASS, "animate-spin", TONE_CLASS[tone]),
  ]),
) as Record<IconTone, string>;

function isShapeGlyph(
  glyph: StarIconGlyph | undefined,
): glyph is {
  viewBox?: string;
  paths: {
    d: string;
    fill?: "none" | "currentColor";
    stroke?: "none" | "currentColor";
    strokeWidth?: number;
    transform?: string;
    opacity?: number;
  }[];
} {
  return Boolean(
    glyph &&
      typeof glyph === "object" &&
      !Array.isArray(glyph) &&
      "paths" in glyph &&
      Array.isArray(glyph.paths),
  );
}

/** 同一份字形对象在多次渲染间复用已生成的 path 元素。 */
const glyphNodeCache = new WeakMap<object, ReactNode>();

function renderGlyph(glyph: StarIconGlyph | undefined): ReactNode {
  if (isShapeGlyph(glyph)) {
    const cached = glyphNodeCache.get(glyph);
    if (cached !== undefined) return cached;
    const nodes = glyph.paths.map((path, index) => (
      <path
        key={index}
        d={path.d}
        fill={path.fill ?? "none"}
        stroke={path.stroke ?? "currentColor"}
        strokeWidth={path.strokeWidth}
        transform={path.transform}
        opacity={path.opacity}
      />
    ));
    glyphNodeCache.set(glyph, nodes);
    return nodes;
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
  font,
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
  const surfaceGlyphValue = !explicitPack && iconName
    ? iconRuntime.surfaceIcons?.[iconName]
    : undefined;
  const surfaceGlyphReference = isStarIconGlyphReference(surfaceGlyphValue)
    ? surfaceGlyphValue
    : undefined;
  const referencedPack = surfaceGlyphReference
    ? iconRuntime.packs.get(surfaceGlyphReference.pack)
    : undefined;
  const referencedGlyph = surfaceGlyphReference
    ? referencedPack?.icons[surfaceGlyphReference.name]
    : undefined;
  const surfaceGlyph = surfaceGlyphReference ? referencedGlyph : surfaceGlyphValue;
  const builtinGlyph = iconName ? BUILTIN_ICON_GLYPHS[iconName as IconName] : undefined;
  const selectedGlyph = packGlyph ?? surfaceGlyph ?? builtinGlyph;
  const glyph = children ?? renderGlyph(selectedGlyph);
  const viewBox = isShapeGlyph(selectedGlyph) ? selectedGlyph.viewBox ?? "0 0 24 24" : "0 0 24 24";
  const source = children != null
    ? "custom"
    : packGlyph !== undefined
      ? "pack"
      : surfaceGlyph !== undefined
        ? surfaceGlyphReference
          ? "reference"
          : "surface"
        : builtinGlyph !== undefined
          ? "builtin"
          : "missing";
  const resolvedPack = source === "pack"
    ? explicitPack
    : source === "reference"
      ? surfaceGlyphReference?.pack
    : source === "surface"
      ? iconRuntime.surfaceId
      : source === "builtin"
        ? "builtin"
        : undefined;

  // 字体图标模式：直接按 className 渲染字体字形，跳过 SVG 解析
  if (font) {
    return (
      <span
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        data-star-icon=""
        data-star-icon-name={iconName || undefined}
        data-star-icon-source="font"
        data-star-motion=""
        className={
          className
            ? cn(ICON_BASE_CLASS, spin && "animate-spin", TONE_CLASS[tone], className)
            : spin
              ? TONE_SPIN_CLASS[tone]
              : TONE_STILL_CLASS[tone]
        }
        {...props}
      >
        <i aria-hidden="true" className={font} style={{ fontSize: size, lineHeight: 1 }} />
      </span>
    );
  }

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
      className={
        className
          ? cn(ICON_BASE_CLASS, spin && "animate-spin", TONE_CLASS[tone], className)
          : spin
            ? TONE_SPIN_CLASS[tone]
            : TONE_STILL_CLASS[tone]
      }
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

"use client";

import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";
import { cn } from "../../lib/cn";
import { SPRING_SOFT } from "../../lib/motion";
import { Spinner } from "../spinner";
import { IconSurfaceProvider } from "../icon/icon-pack";
import { useOptionalStylePacks } from "../theme-provider/style-pack-provider";
import type { StarSurface } from "../theme-provider/style-tokens";

/** 卡片外观 */
export type CardVariant = "default" | "outline" | "ghost" | "muted" | "dashed";

/** 卡片尺寸 */
export type CardSize = "sm" | "md" | "lg";

/** 卡片语气 */
export type CardTone = "default" | "primary" | "success" | "warning" | "danger" | "info";

/** 卡片圆角：预设令牌，或任意 CSS 长度 / 函数 */
export type CardRadius = "sm" | "md" | "lg" | "full" | (string & {});

const RADIUS_VALUE: Record<"sm" | "md" | "lg" | "full", string> = {
  sm: "var(--star-radius-sm)",
  md: "var(--star-radius-md)",
  lg: "var(--star-radius-lg)",
  full: "var(--star-radius-full)",
};

/** 卡片容器属性 */
export interface CardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  /** 外观：默认带阴影、描边、幽灵 */
  variant?: CardVariant;
  /** 内边距阶梯，默认 md */
  size?: CardSize;
  /** 语义色调 */
  tone?: CardTone;
  /** 圆角：sm / md / lg / full，或任意 CSS 值；默认跟随令牌 lg */
  radius?: CardRadius;
  /** 表面皮肤：覆盖全局 surface，只作用于这张卡片及其内容；default 表示继承 */
  surface?: StarSurface;
  /** 去掉内边距，交给子元素自己控制；适合通栏封面或整块图片 */
  flush?: boolean;
  /**
   * 内容溢出：默认 `hidden` 让圆角裁切封面与通栏内容；
   * `visible` 供卡内浮层 / 横向滚动列表溢出显示（如窄侧栏里的标签栏）。
   */
  overflow?: "hidden" | "visible";
  /** 可点击态：悬停上浮并加深阴影，键盘聚焦时带焦点环 */
  interactive?: boolean;
  /** 头部槽位 */
  header?: ReactNode;
  /** 底部槽位 */
  footer?: ReactNode;
  /** 头部右侧附加槽位 */
  extra?: ReactNode;
  /** 加载态 */
  loading?: boolean;
  /** 卡片内容 */
  children?: ReactNode;
}

const VARIANT_CLASS: Record<CardVariant, string> = {
  default:
    "border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]",
  outline: "border border-[var(--star-border-strong)] bg-transparent",
  ghost: "border border-transparent bg-[var(--star-surface-2)]",
  muted: "border border-transparent bg-[var(--star-surface-2)]",
  dashed: "border border-dashed border-[var(--star-border-strong)] bg-transparent",
};

const SIZE_PAD: Record<CardSize, string> = {
  sm: "0.875rem",
  md: "1.25rem",
  lg: "1.75rem",
};

const TONE_CLASS: Record<CardTone, string> = {
  default: "",
  primary: "border-[var(--star-primary)]/35",
  success: "border-[var(--star-success)]/35",
  warning: "border-[var(--star-warning)]/35",
  danger: "border-[var(--star-danger)]/35",
  info: "border-[var(--star-info)]/35",
};

/**
 * 卡片容器
 * 内边距统一走 `--star-card-pad`，想在某处更紧凑或更宽松只改这个变量即可。
 * `interactive` 时上浮由 motion 弹簧驱动，指针在中途离开也会平滑收住。
 * @param props 外观、可点击态与原生 div 属性
 * @returns 卡片元素
 */
export function Card({
  className,
  variant = "default",
  size = "md",
  tone = "default",
  radius,
  surface = "default",
  flush = false,
  overflow = "hidden",
  interactive = false,
  header,
  footer,
  extra,
  loading = false,
  children,
  style,
  ...props
}: CardProps) {
  const reduce = useReducedMotion();
  const reactive = interactive && !reduce;
  const stylePackContext = useOptionalStylePacks();
  const surfacePack =
    surface === "default"
      ? undefined
      : stylePackContext?.packs.find((pack) => pack.id === surface);

  const card = (
    <motion.div
      {...props}
      style={
        {
          "--star-card-pad": flush ? "0px" : SIZE_PAD[size],
          ...(header || extra ? { "--star-card-content-pt": "0px" } : null),
          ...(radius
            ? { borderRadius: RADIUS_VALUE[radius as keyof typeof RADIUS_VALUE] ?? radius }
            : null),
          ...style,
        } as CSSProperties
      }
      whileHover={reactive ? { y: -3 } : undefined}
      whileTap={reactive ? { scale: 0.985 } : undefined}
      transition={SPRING_SOFT}
      data-star-motion={interactive ? "" : undefined}
      data-star-card=""
      data-variant={variant}
      data-star-surface={surface === "default" || !surface ? undefined : surface}
      data-size={size}
      data-tone={tone}
      data-loading={String(loading)}
      className={cn(
        "relative rounded-[var(--star-radius-lg)] text-[var(--star-fg)]",
        overflow === "visible" ? "overflow-visible" : "overflow-hidden",
        VARIANT_CLASS[variant],
        TONE_CLASS[tone],
        interactive && [
          "transition-[box-shadow,border-color] duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
          "hover:border-[var(--star-border-strong)] hover:shadow-[var(--star-shadow-pop)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        ],
        className,
      )}
    >
      {header ? (
        <div
          data-star-card-header=""
          className="flex flex-wrap items-start justify-between gap-3 p-[var(--star-card-pad)] pb-0"
        >
          <div data-star-card-header-main="" className="min-w-0 flex-1 basis-32">
            {header}
          </div>
          {extra ? (
            <div data-star-card-extra="" className="shrink-0">
              {extra}
            </div>
          ) : null}
        </div>
      ) : extra ? (
        <div
          data-star-card-header=""
          data-star-card-extra=""
          className="flex justify-end p-[var(--star-card-pad)] pb-0"
        >
          {extra}
        </div>
      ) : null}
      <div
        data-star-card-body=""
        className={cn(loading && "pointer-events-none opacity-45")}
      >
        {children}
      </div>
      {footer ? (
        <div
          data-star-card-footer=""
          className="flex items-center gap-2 px-[var(--star-card-pad)] pb-[var(--star-card-pad)]"
        >
          {footer}
        </div>
      ) : null}
      {loading ? (
        <span className="absolute inset-0 grid place-items-center bg-[var(--star-surface)]/35">
          <Spinner size="md" label="加载中" />
        </span>
      ) : null}
    </motion.div>
  );

  return surface === "default" ? (
    card
  ) : (
    <IconSurfaceProvider
      surfaceId={surfacePack?.id ?? surface}
      style={surfacePack?.iconStyle}
      icons={surfacePack?.icons}
    >
      {card}
    </IconSurfaceProvider>
  );
}

/**
 * 卡片头部
 * @param props 原生 div 属性
 * @returns 头部容器
 */
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-star-card-header=""
      className={cn("flex flex-col gap-1.5 p-[var(--star-card-pad)]", className)}
      {...props}
    />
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
      data-star-card-title=""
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
  return (
    <p
      data-star-card-description=""
      className={cn("text-sm text-[var(--star-fg-2)]", className)}
      {...props}
    />
  );
}

/**
 * 卡片主体
 * @param props 原生 div 属性
 * @returns 主体容器
 */
export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-star-card-content=""
      className={cn(
        "px-[var(--star-card-pad)] pb-[var(--star-card-pad)]",
        "pt-[var(--star-card-content-pt,var(--star-card-pad))]",
        "[&:not(:first-child)]:pt-0",
        className,
      )}
      {...props}
    />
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
      data-star-card-footer=""
      className={cn("flex items-center gap-2 px-[var(--star-card-pad)] pb-[var(--star-card-pad)]", className)}
      {...props}
    />
  );
}

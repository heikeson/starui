/**
 * @file 二维码展示
 * @description 承载「一张已生成好的二维码图 + 四种状态 + 兜底文案」；
 *              编码、下载与灯箱都留在宿主，库只保证尺寸固定不抖动。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 22:04
 */
"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { DURATION, timed } from "../../lib/motion";
import { Button } from "../button";
import { CopyButton } from "../copy-button";
import { Skeleton } from "../skeleton";

/** 二维码状态：宿主把生成状态抬进来 */
export type QRCodeStatus = "idle" | "loading" | "ready" | "error";

/** 预设尺寸 160 / 220 / 280，或直接给 px */
export type QRCodeSize = "sm" | "md" | "lg" | number;

/** 二维码属性 */
export interface QRCodeProps {
  /** 已生成的图片地址（dataURL 或 URL） */
  src?: string;
  /** 博客侧图片字段，等价于 `src`；同时传入时 `src` 优先 */
  dataUrl?: string;
  /** 博客侧链接字段，等价于 `value` */
  url?: string;
  /** 博客侧状态对象或状态值；等价于 `status` */
  state?: QRCodeStatus | { status?: QRCodeStatus };
  /** 传入后渲染返回按钮（博客侧二维码页用） */
  onBack?: () => void;
  /** 宿主传入的生成状态，默认 idle；ready 但没有 src 视为 error */
  status?: QRCodeStatus;
  /** 预设档位或任意像素，默认 md（220） */
  size?: QRCodeSize;
  /** 二维码承载的原始文本，用于 alt 与兜底「复制链接」 */
  value?: string;
  /** 图上方可选说明 */
  label?: string;
  /** 失败槽；不传时为「二维码生成失败」+ 复制链接 */
  fallback?: ReactNode;
  /** 传入后失败槽出现重试键 */
  onRetry?: () => void;
  /** 重试键文案，默认「重试」 */
  retryLabel?: string;
  /** 白底 + 1px 描边，默认开：扫码识别需要浅底 */
  frame?: boolean;
  /** 圆角，默认 --star-radius-sm */
  radius?: string;
  /** 根节点额外类名 */
  className?: string;
}

const PRESET_SIZE: Record<Exclude<QRCodeSize, number>, number> = {
  sm: 160,
  md: 220,
  lg: 280,
};

/**
 * 二维码展示
 * 容器尺寸由 `size` 固定，idle / loading / ready / error 四态都不改变布局，
 * 避免生成过程中面板塌高；点击不做任何事，放大交给宿主的灯箱组合。
 * @param props 图片地址、状态、尺寸、说明与兜底槽
 * @returns 二维码区块
 */
export function QRCode({
  src,
  dataUrl,
  url,
  state: qrState,
  status,
  size = "md",
  value,
  label,
  fallback,
  onRetry,
  onBack,
  retryLabel = "重试",
  frame = true,
  radius = "var(--star-radius-sm)",
  className,
}: QRCodeProps) {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const effectiveSrc = src ?? dataUrl;
  const effectiveValue = value ?? url;
  const inputStatus =
    status ?? (typeof qrState === "string" ? qrState : qrState?.status) ?? "idle";

  // 换图后重新给一次机会，否则上一张 404 会把新图一直按在失败态
  useEffect(() => {
    setFailed(false);
  }, [effectiveSrc]);

  const px = typeof size === "number" ? size : PRESET_SIZE[size];
  const resolvedStatus: QRCodeStatus =
    inputStatus === "error" || failed || (inputStatus === "ready" && !effectiveSrc)
      ? "error"
      : inputStatus;
  const alt = `二维码：${effectiveValue ?? label ?? "扫码访问"}`;

  const boxStyle: CSSProperties = { width: px, height: px, borderRadius: radius };

  return (
    <div
      data-star-qr-code=""
      data-state={resolvedStatus}
      data-size={String(size)}
      data-frame={String(frame)}
      aria-busy={resolvedStatus === "loading" || undefined}
      className={cn("inline-flex flex-col items-center gap-2", className)}
    >
      {onBack ? (
        <Button type="text" size="sm" onClick={onBack} className="self-start">
          ← 返回
        </Button>
      ) : null}
      {label ? (
        <span data-star-qr-code-label="" className="text-xs text-[var(--star-fg-2)]">
          {label}
        </span>
      ) : null}

      <div
        data-star-qr-code-frame=""
        style={boxStyle}
        className={cn(
          // 内边距给二维码留出静区（quiet zone），图案不会顶到描边上
          "relative grid place-items-center overflow-hidden p-[7%]",
          frame &&
            "border border-[var(--star-border)] bg-[var(--star-qr-surface)]",
        )}
      >
        {resolvedStatus === "loading" ? (
          <Skeleton
            variant="rectangular"
            className="size-full bg-[color-mix(in_oklab,var(--star-qr-fg)_8%,transparent)]"
          />
        ) : null}

        {resolvedStatus === "ready" && effectiveSrc ? (
          <motion.img
            key={effectiveSrc}
            data-star-qr-code-image=""
            data-star-motion=""
            src={effectiveSrc}
            alt={alt}
            draggable={false}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduce ? { duration: 0 } : timed(DURATION.base)}
            onError={() => setFailed(true)}
            className="size-full object-contain"
          />
        ) : null}

        {resolvedStatus === "error" ? (
          <div
            data-star-qr-code-fallback=""
            role="status"
            className="flex size-full flex-col items-center justify-center gap-2 px-2 text-center"
          >
            {fallback ?? (
              <>
                <p className="text-xs leading-relaxed text-[var(--star-qr-fg-2)]">
                  二维码生成失败
                </p>
                {effectiveValue ? (
                  <p className="max-h-10 w-full overflow-hidden break-all px-1 text-(length:--star-text-2xs) leading-relaxed text-[var(--star-qr-fg-2)] opacity-80">
                    {effectiveValue}
                  </p>
                ) : null}
                <div className="flex flex-wrap items-center justify-center gap-1">
                  {effectiveValue ? (
                    <CopyButton
                      text={effectiveValue}
                      label="复制链接"
                      size="sm"
                      compact
                      className="bg-[color-mix(in_oklab,var(--star-qr-fg)_8%,transparent)] text-[var(--star-qr-fg)] hover:bg-[color-mix(in_oklab,var(--star-qr-fg)_14%,transparent)]"
                    />
                  ) : null}
                  {onRetry ? (
                    <Button
                      type="text"
                      size="sm"
                      onClick={onRetry}
                      className="text-[var(--star-qr-fg-2)] hover:bg-[color-mix(in_oklab,var(--star-qr-fg)_8%,transparent)] hover:text-[var(--star-qr-fg)]"
                    >
                      {retryLabel}
                    </Button>
                  ) : null}
                </div>
              </>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

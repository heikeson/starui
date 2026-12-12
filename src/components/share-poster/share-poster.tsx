/**
 * @file 分享海报预览与下载
 * @description 承载海报成品的「等比预览 + 下载 + 三态」；canvas 绘制、文案排版与
 *              水印都留在宿主，库只保证预览与产物比例一致、非 ready 时按钮不可用但不跳版。
 *              版式对齐站点实现：预览为浅色媒体框，下载是整宽深色按钮（禁用时转浅灰）。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 23:10 下载入口抽成 SharePosterDownload，按钮改为整宽深色（对齐站点）
 */
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { DURATION, timed } from "../../lib/motion";
import { Button, buttonVariants } from "../button";

/** 下载入口沿用按钮的整宽主色样式，不另起一套按钮 */
const DOWNLOAD_CLASS = buttonVariants({ type: "primary", size: "lg", block: true });

/** 下载图标 */
function DownloadGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4 shrink-0"
    >
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M4 20h16" />
    </svg>
  );
}

/** 海报状态：rendering 由宿主画布生成期间置入 */
export type SharePosterStatus = "idle" | "rendering" | "ready" | "error";

/** 海报下载入口属性 */
export interface SharePosterDownloadProps {
  /** 生成状态，非 ready 时禁用，默认 idle */
  status?: SharePosterStatus;
  /** 博客侧状态对象或状态值，等价于 `status` */
  state?: SharePosterStatus | { status?: SharePosterStatus };
  /** 成品图地址；有 href 时可省略 */
  src?: string;
  /** 下载地址；与 onDownload 二选一，有 src 时可省略 */
  href?: string;
  /** 下载文件名，默认 poster.png */
  fileName?: string;
  /** 按钮文案，默认「下载海报」 */
  label?: string;
  /** 走回调时渲染按钮；不传时按 href / src 渲染真链接 */
  onDownload?: () => void;
  /** 额外类名 */
  className?: string;
}

/** 分享海报属性 */
export interface SharePosterProps {
  /** 成品图地址（blob URL / dataURL） */
  src?: string;
  /** 宿主生成状态，默认 idle；ready 但没有 src 视为 error */
  status?: SharePosterStatus;
  /** 博客侧状态对象或状态值，等价于 `status` */
  state?: SharePosterStatus | { status?: SharePosterStatus };
  /** 宽高比，0.8 = 4:5，必须与宿主画布一致，默认 0.8 */
  aspect?: number;
  /** 预览最大高度，默认 70dvh（不用 vh） */
  maxHeight?: string;
  /** 下载文件名，默认 poster.png */
  fileName?: string;
  /** 下载地址；有 src 时可省略，内部直接用 src */
  href?: string;
  /** 走回调时改渲染按钮；与 href 二选一 */
  onDownload?: () => void;
  /** 下载按钮文案，默认「下载海报」 */
  downloadLabel?: string;
  /** 是否渲染内置下载入口，默认 true；放进分享面板右栏时通常关掉 */
  showDownload?: boolean;
  /** rendering 态文案，默认「海报生成中…」 */
  renderingText?: string;
  /** error 态内容，默认「生成失败，重试」 */
  retry?: ReactNode;
  /** 预览图替代文本，默认「分享海报」；与博客侧 `alt` 互为别名 */
  label?: string;
  /** 博客侧替代文本字段，等价于 `label` */
  alt?: string;
  /** 预览圆角，默认 --star-radius-md */
  radius?: string;
  /** 根节点额外类名 */
  className?: string;
}

/**
 * 海报下载入口
 * 非 ready 时保留在原位只做禁用，避免底部操作区跳动；`href` 模式是真链接，
 * 右键可存、键盘可回车。
 * @param props 状态、地址、文件名与文案
 * @returns 下载入口
 */
export function SharePosterDownload({
  status,
  state,
  src,
  href,
  fileName = "poster.png",
  label = "下载海报",
  onDownload,
  className,
}: SharePosterDownloadProps) {
  const resolvedStatus =
    status ?? (typeof state === "string" ? state : state?.status) ?? "idle";
  const target = href ?? src;
  const ready = resolvedStatus === "ready" && Boolean(target);
  const text = resolvedStatus === "rendering" ? "生成中" : label;

  if (onDownload) {
    return (
      <Button
        type="primary"
        size="lg"
        block
        disabled={!ready}
        aria-disabled={!ready}
        onClick={onDownload}
        data-star-share-poster-download=""
        data-state={ready ? "ready" : resolvedStatus}
        icon={<DownloadGlyph />}
        className={className}
      >
        {text}
      </Button>
    );
  }

  if (target && ready) {
    return (
      <a
        data-star-share-poster-download=""
        data-state="ready"
        href={target}
        download={fileName}
        className={cn(DOWNLOAD_CLASS, className)}
      >
        <DownloadGlyph />
        {text}
      </a>
    );
  }

  return (
    <span
      data-star-share-poster-download=""
      data-state={resolvedStatus}
      aria-disabled="true"
      className={cn(DOWNLOAD_CLASS, "pointer-events-none opacity-50", className)}
    >
      <DownloadGlyph />
      {text}
    </span>
  );
}

/**
 * 分享海报
 * 预览容器按 `aspect` 撑开，三态共用同一个比例框，因此生成前后高度不变；
 * 非 ready 时下载入口保留在原位，只做禁用，不让底部操作区跳动。
 * @param props 成品地址、状态、比例、下载方式与文案
 * @returns 海报区块
 */
export function SharePoster({
  src,
  status,
  state,
  aspect = 0.8,
  maxHeight = "70dvh",
  fileName = "poster.png",
  href,
  onDownload,
  downloadLabel = "下载海报",
  showDownload = true,
  renderingText = "海报生成中…",
  retry,
  label,
  alt,
  radius = "var(--star-radius-md)",
  className,
}: SharePosterProps) {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const resolvedStatus =
    status ?? (typeof state === "string" ? state : state?.status) ?? "idle";
  const resolvedLabel = label ?? alt ?? "分享海报";

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const resolvedState: SharePosterStatus =
    resolvedStatus === "error" || failed || (resolvedStatus === "ready" && !src) ? "error" : resolvedStatus;

  return (
    <div
      data-star-share-poster=""
      data-state={resolvedState}
      aria-busy={resolvedState === "rendering" || undefined}
      className={cn("flex w-full flex-col gap-3", className)}
    >
      <div
        data-star-share-poster-preview=""
        style={{ aspectRatio: aspect, maxHeight, borderRadius: radius }}
        className={cn(
          "relative w-full overflow-hidden",
          "border border-[var(--star-border)] bg-[var(--star-surface-2)]",
        )}
      >
        {resolvedState === "ready" && src ? (
          <motion.img
            key={src}
            data-star-share-poster-image=""
            data-star-motion=""
            src={src}
            alt={resolvedLabel}
            draggable={false}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduce ? { duration: 0 } : timed(DURATION.base)}
            onError={() => setFailed(true)}
            className="size-full object-cover"
          />
        ) : null}

        {resolvedState === "rendering" ? (
          <div className="flex size-full items-center justify-center px-4 text-center text-xs leading-relaxed text-[var(--star-fg-2)]">
            {renderingText}
          </div>
        ) : null}

        {resolvedState === "error" ? (
          <div
            data-star-share-poster-fallback=""
            role="status"
            className="grid size-full place-items-center p-4 text-center text-xs leading-relaxed text-[var(--star-fg-2)]"
          >
            {retry ?? "生成失败，重试"}
          </div>
        ) : null}
      </div>

      {showDownload ? (
        <div data-star-share-poster-actions="" className="flex items-center">
          <SharePosterDownload
            status={resolvedState}
            src={src}
            href={href}
            fileName={fileName}
            label={downloadLabel}
            onDownload={onDownload}
          />
        </div>
      ) : null}
    </div>
  );
}

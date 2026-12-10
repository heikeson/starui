"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { cn } from "../../lib/cn";

/** 上传列表形态 */
export type UploadListType = "text" | "picture";

/** 上传状态 */
export type UploadStatus = "default" | "uploading" | "success" | "error" | "disabled";

/** 上传区属性 */
export interface UploadProps {
  /** 接受的文件类型，同 `<input accept>` */
  accept?: string;
  /** 是否多选，默认 true */
  multiple?: boolean;
  /** 单个文件大小上限（MB） */
  maxSize?: number;
  /** 最大文件数 */
  maxCount?: number;
  /** 列表形态，默认 text */
  listType?: UploadListType;
  /** 上传前校验；返回 false 时忽略 */
  beforeUpload?: (file: File) => boolean | Promise<boolean>;
  /** 选中文件回调 */
  onFiles?: (files: File[]) => void;
  /** 整体状态 */
  status?: UploadStatus;
  /** 禁用 */
  disabled?: boolean;
  /** 主文案 */
  title?: string;
  /** 副文案 */
  hint?: string;
  /**
   * 拖拽悬停时是否给整块 1.01 的放大反馈，默认 `false`（与既有观感一致）。
   * 只影响拖拽区本身；文件列表的进入动画不在此开关范围内。
   */
  animated?: boolean;
  /** 追加到根节点的类名 */
  className?: string;
}

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

const STATUS_CLASS: Record<UploadStatus, string> = {
  default: "border-[var(--star-border-strong)] bg-[var(--star-surface-2)]/40 hover:border-[var(--star-fg-3)]",
  uploading: "border-[var(--star-primary)] bg-[var(--star-primary-soft)]",
  success: "border-[var(--star-success)] bg-[var(--star-success-soft)]",
  error: "border-[var(--star-danger)] bg-[var(--star-danger-soft)]",
  disabled: "border-[var(--star-border)] bg-[var(--star-surface-2)]/30",
};

function PicturePreview({ file }: { file: File }) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!file.type.startsWith("image/")) return;
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);

  return url ? (
    <img src={url} alt="" className="size-9 rounded-[var(--star-radius-xs)] object-cover" />
  ) : (
    <span className="grid size-9 place-items-center rounded-[var(--star-radius-xs)] bg-[var(--star-surface-2)] text-star-2xs text-[var(--star-fg-3)]">
      FILE
    </span>
  );
}

/**
 * 上传区
 * 拖拽或点击选文件，支持大小、数量与 beforeUpload 过滤；列表可切换文字 / 缩略图。
 * @param props 类型、上限、状态与回调
 * @returns 上传区
 */
export function Upload({
  accept,
  multiple = true,
  maxSize,
  maxCount,
  listType = "text",
  beforeUpload,
  onFiles,
  status = "default",
  disabled = false,
  title = "拖拽文件到这里，或点击选择",
  hint,
  animated = false,
  className,
}: UploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [picked, setPicked] = useState<File[]>([]);
  const [rejected, setRejected] = useState(0);
  const resolvedStatus: UploadStatus = disabled ? "disabled" : status;

  async function handleFiles(list: FileList | null) {
    if (!list || disabled) return;
    let files = Array.from(list);
    const sizeKept = maxSize ? files.filter((file) => file.size <= maxSize * 1024 * 1024) : files;
    let rejectedCount = files.length - sizeKept.length;
    files = sizeKept;

    if (maxCount) {
      const room = Math.max(0, maxCount - picked.length);
      rejectedCount += Math.max(0, files.length - room);
      files = files.slice(0, room);
    }

    if (beforeUpload) {
      const allowed: File[] = [];
      for (const file of files) {
        if (await beforeUpload(file)) allowed.push(file);
        else rejectedCount += 1;
      }
      files = allowed;
    }

    setRejected(rejectedCount);
    if (!files.length) return;
    setPicked((current) => (multiple ? [...current, ...files] : files));
    onFiles?.(files);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    void handleFiles(event.dataTransfer.files);
  }

  return (
    <div
      data-star-upload=""
      data-status={resolvedStatus}
      className={cn("flex flex-col gap-2", className)}
    >
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        data-star-motion=""
        data-star-upload-drop=""
        data-dragging={String(dragging)}
        data-animated={String(animated)}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-[var(--star-radius-lg)] border border-dashed px-6 py-10 text-center",
          "transition-[border-color,background-color,transform] duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          dragging ? "border-[var(--star-primary)] bg-[var(--star-primary-soft)]" : STATUS_CLASS[resolvedStatus],
          disabled && "cursor-not-allowed opacity-50",
        )}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="size-7 text-[var(--star-fg-3)]">
          <path d="M12 16V6m0 0-4 4m4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 16v2.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V16" strokeLinecap="round" />
        </svg>
        <p className="text-sm font-medium text-[var(--star-fg)]">{title}</p>
        {hint ? <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">{hint}</p> : null}
        {accept ? <p className="text-star-xs text-[var(--star-fg-3)]">支持：{accept}</p> : null}
        {maxCount ? <p className="text-star-xs text-[var(--star-fg-3)]">最多 {maxCount} 个</p> : null}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          void handleFiles(event.target.files);
          event.target.value = "";
        }}
      />

      {rejected > 0 ? (
        <p role="alert" className="text-xs text-[var(--star-danger)]">
          有 {rejected} 个文件{maxSize ? `超过 ${maxSize} MB` : ""}或不符合数量 / 校验规则，已跳过。
        </p>
      ) : null}

      {picked.length ? (
        <ul className={cn("flex flex-col gap-1", listType === "picture" && "grid grid-cols-2 gap-2")}>
          {picked.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className={cn(
                "flex items-center justify-between gap-2 rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] px-2.5 py-1.5 text-xs",
                listType === "picture" && "min-w-0",
              )}
            >
              <span className="flex min-w-0 items-center gap-2">
                {listType === "picture" ? <PicturePreview file={file} /> : null}
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-[var(--star-fg-2)]">{file.name}</span>
                  <span className="text-star-2xs tabular-nums text-[var(--star-fg-3)]">{formatSize(file.size)}</span>
                </span>
              </span>
              <button
                type="button"
                aria-label={`移除 ${file.name}`}
                onClick={() => setPicked((current) => current.filter((_, item) => item !== index))}
                className="inline-flex size-5 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

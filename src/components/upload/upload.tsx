"use client";

import { useRef, useState, type DragEvent } from "react";
import { cn } from "../../lib/cn";

/** 上传区属性 */
export interface UploadProps {
  /** 接受的文件类型，同 `<input accept>`，如 `image/*,.pdf` */
  accept?: string;
  /** 是否多选，默认 true */
  multiple?: boolean;
  /** 单个文件大小上限（MB），超出会被忽略并提示 */
  maxSize?: number;
  /** 选中文件回调 */
  onFiles?: (files: File[]) => void;
  /** 禁用 */
  disabled?: boolean;
  /** 主文案 */
  title?: string;
  /** 副文案 */
  hint?: string;
  className?: string;
}

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/**
 * 上传区
 * 拖拽或点击选文件，只做「选择与列表」，不发起上传——真正的传输由使用方在 `onFiles` 里做。
 * 超过 `maxSize` 的文件会被过滤并在列表下方提示，不会静默丢弃。
 * @param props 类型、大小上限与回调
 * @returns 上传区
 */
export function Upload({
  accept,
  multiple = true,
  maxSize,
  onFiles,
  disabled = false,
  title = "拖拽文件到这里，或点击选择",
  hint,
  className,
}: UploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [picked, setPicked] = useState<File[]>([]);
  const [rejected, setRejected] = useState(0);

  function handleFiles(list: FileList | null) {
    if (!list || disabled) return;
    const files = Array.from(list);
    const kept = maxSize ? files.filter((file) => file.size <= maxSize * 1024 * 1024) : files;
    setRejected(files.length - kept.length);
    if (!kept.length) return;
    setPicked((current) => (multiple ? [...current, ...kept] : kept));
    onFiles?.(kept);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    handleFiles(event.dataTransfer.files);
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div
        role="button"
        tabIndex={0}
        aria-disabled={disabled || undefined}
        data-star-motion=""
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(event) => {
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
          "transition-[border-color,background-color] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          dragging
            ? "border-[var(--star-primary)] bg-[var(--star-primary-soft)]"
            : "border-[var(--star-border-strong)] bg-[var(--star-surface-2)]/40 hover:border-[var(--star-fg-3)]",
          disabled && "cursor-not-allowed opacity-50",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="size-7 text-[var(--star-fg-3)]"
        >
          <path d="M12 16V6m0 0-4 4m4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 16v2.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V16" strokeLinecap="round" />
        </svg>
        <p className="text-sm font-medium text-[var(--star-fg)]">{title}</p>
        {hint ? (
          <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">{hint}</p>
        ) : null}
        {accept ? (
          <p className="text-[11px] text-[var(--star-fg-3)]">支持：{accept}</p>
        ) : null}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = "";
        }}
      />

      {rejected > 0 ? (
        <p role="alert" className="text-xs text-[var(--star-danger)]">
          有 {rejected} 个文件超过 {maxSize} MB，已跳过。
        </p>
      ) : null}

      {picked.length ? (
        <ul className="flex flex-col gap-1">
          {picked.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center justify-between gap-2 rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] px-2.5 py-1.5 text-xs"
            >
              <span className="truncate text-[var(--star-fg-2)]">{file.name}</span>
              <span className="flex shrink-0 items-center gap-2 tabular-nums text-[var(--star-fg-3)]">
                {formatSize(file.size)}
                <button
                  type="button"
                  aria-label={`移除 ${file.name}`}
                  onClick={() =>
                    setPicked((current) => current.filter((_, item) => item !== index))
                  }
                  className="inline-flex size-5 items-center justify-center rounded-full transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                >
                  ×
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

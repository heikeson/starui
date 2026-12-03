import { useEffect, useRef, useState } from "react";
import { cn } from "@heikeson/starui";
import { groupLabel, type DemoEntry } from "../registry";
import type { ViewportId } from "./viewport-switch";

interface DemoCardProps {
  entry: DemoEntry;
  /** 当前预览宽度档位 */
  viewport: ViewportId;
  /** 在列表中的位置，用于入场延迟 */
  index?: number;
}

type CopyState = "idle" | "copied" | "failed";

/** 复制图标 */
function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className="size-3"
    >
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6.5A3.5 3.5 0 0 0 3 6.5v6A2.5 2.5 0 0 0 5.5 15" />
    </svg>
  );
}

/** 复制成功图标 */
function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className="size-3"
    >
      <path d="m4 12.5 5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * 单个组件预览卡：标题区 + 预览画布 + 源码。
 * @param props 组件元数据与当前视口档位
 * @returns 预览卡元素
 */
export function DemoCard({ entry, viewport, index = 0 }: DemoCardProps) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);
  const { Demo } = entry;

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  async function handleCopy() {
    let next: CopyState = "copied";
    try {
      await navigator.clipboard.writeText(entry.code);
    } catch {
      next = "failed";
    }

    setCopyState(next);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState("idle"), 1600);
  }

  const copyLabel =
    copyState === "copied" ? "已复制" : copyState === "failed" ? "复制失败" : "复制";

  return (
    <article
      id={entry.id}
      data-demo-id={entry.id}
      className="pg-reveal scroll-mt-20 overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <header className="flex flex-wrap items-start gap-2 border-b border-[var(--star-border)] px-5 py-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-[var(--star-fg)]">{entry.name}</h3>
            <span className="rounded-full bg-[var(--star-surface-2)] px-2 py-0.5 text-[11px] text-[var(--star-fg-3)]">
              {groupLabel(entry.group)}
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[var(--star-fg-2)]">{entry.summary}</p>
        </div>
      </header>

      <div className="pg-canvas px-4 py-6 sm:px-6">
        <div
          className="mx-auto w-full transition-[max-width] duration-300 ease-[var(--star-ease)]"
          style={{ maxWidth: viewport === "full" ? undefined : Number(viewport) }}
        >
          <Demo />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[var(--star-border)] px-5 py-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          源码
        </span>
        <button
          type="button"
          onClick={() => {
            void handleCopy();
          }}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-1 text-[11px] font-medium",
            "transition-colors duration-[var(--star-duration)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
            copyState === "copied"
              ? "border-[var(--star-success)] text-[var(--star-success)]"
              : copyState === "failed"
                ? "border-[var(--star-danger)] text-[var(--star-danger)]"
                : "border-[var(--star-border)] text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
          )}
        >
          {copyState === "copied" ? <CheckIcon /> : <CopyIcon />}
          {copyLabel}
        </button>
      </div>

      <pre className="pg-scroll max-h-80 overflow-auto border-t border-[var(--star-border)] bg-[var(--star-surface-2)] px-5 py-4 text-[12px] leading-relaxed text-[var(--star-fg-2)]">
        <code>{entry.code}</code>
      </pre>
    </article>
  );
}

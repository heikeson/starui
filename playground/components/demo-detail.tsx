import { CopyButton, cn } from "@heikeson/starui";
import { groupLabel, type DemoEntry } from "../registry";
import type { ViewportId } from "./viewport-switch";

interface DemoDetailProps {
  entry: DemoEntry;
  /** 当前预览宽度档位 */
  viewport: ViewportId;
  /** 上一个 / 下一个组件，用于连续翻阅 */
  prev?: DemoEntry;
  next?: DemoEntry;
  onNavigate: (id: string) => void;
}

/**
 * 单个组件详情：标题区 + 预览舞台 + 可折叠源码 + 前后翻阅。
 * @param props 当前组件、视口档位与相邻组件
 * @returns 详情视图
 */
export function DemoDetail({ entry, viewport, prev, next, onNavigate }: DemoDetailProps) {
  const { Demo } = entry;
  const lineCount = entry.code.split("\n").length;

  return (
    <article key={entry.id} className="flex flex-col gap-5">
      <header className="flex flex-col gap-3">
        <nav aria-label="当前位置" className="flex items-center gap-2 text-[11px] text-[var(--star-fg-3)]">
          <span className="rounded-full border border-[var(--star-border)] px-2 py-0.5">
            {groupLabel(entry.group)}
          </span>
          <span aria-hidden="true">/</span>
          <code className="font-mono">{entry.id}</code>
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-[26px] font-semibold leading-tight tracking-tight text-[var(--star-fg)]">
              {entry.name}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--star-fg-2)]">
              {entry.summary}
            </p>
          </div>
          <CopyButton
            text={entry.code}
            label="复制源码"
            copiedLabel="已复制"
            failedLabel="复制失败"
            variant="outline"
            size="sm"
          />
        </div>
      </header>

      <section
        aria-label={`${entry.name} 预览`}
        data-star-scroll=""
        className="pg-stage rounded-[var(--star-radius-lg)] border border-[var(--star-border)]"
      >
        <div
          className="mx-auto w-full min-w-0 transition-[max-width] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]"
          style={{ maxWidth: viewport === "full" ? undefined : Number(viewport) }}
        >
          <Demo />
        </div>
      </section>

      <details className="pg-source group overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)]">
        <summary
          className={cn(
            "flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-2.5",
            "text-[11px] font-medium text-[var(--star-fg-2)]",
            "transition-colors duration-[var(--star-duration)] hover:text-[var(--star-fg)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          )}
        >
          <span className="flex items-center gap-2">
            <span className="font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              源码
            </span>
            <span className="tabular-nums text-[var(--star-fg-3)]">{lineCount} 行</span>
          </span>
          <span
            aria-hidden="true"
            className="text-[var(--star-fg-3)] transition-transform duration-[var(--star-duration)] group-open:rotate-180"
          >
            ▾
          </span>
        </summary>
        <pre className="pg-scroll max-h-[420px] overflow-auto border-t border-[var(--star-border)] bg-[var(--star-surface-2)] px-4 py-3 text-[12px] leading-relaxed text-[var(--star-fg-2)]">
          <code>{entry.code}</code>
        </pre>
      </details>

      <footer className="flex items-center justify-between gap-3 border-t border-[var(--star-border)] pt-4">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(prev.id)}
            className="group flex min-w-0 items-center gap-2 rounded-[var(--star-radius-sm)] px-2 py-1.5 text-left text-xs text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            <span aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5">
              ←
            </span>
            <span className="truncate">{prev.name}</span>
          </button>
        ) : (
          <span />
        )}

        {next ? (
          <button
            type="button"
            onClick={() => onNavigate(next.id)}
            className="group flex min-w-0 items-center gap-2 rounded-[var(--star-radius-sm)] px-2 py-1.5 text-right text-xs text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            <span className="truncate">{next.name}</span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </button>
        ) : (
          <span />
        )}
      </footer>
    </article>
  );
}

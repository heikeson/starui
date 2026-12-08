import {
  CopyButton,
  PageHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  cn,
} from "@heikeson/starui";
import { useEffect, useState } from "react";
import componentApis, { type ComponentApi } from "virtual:star-api";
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
 * 单个组件详情：页头 + 带预览工具栏的舞台 + API / 源码检查区 + 前后翻阅。
 * 把 API 与源码收进标签页，默认打开 API，页面不再因为两张长折叠区无限拉长。
 * @param props 当前组件、视口档位与相邻组件
 * @returns 详情视图
 */
export function DemoDetail({ entry, viewport, prev, next, onNavigate }: DemoDetailProps) {
  const { Demo } = entry;
  const lineCount = entry.code.split("\n").length;
  const staticApi = componentApis[entry.id];
  const [liveApi, setLiveApi] = useState<{ id: string; api?: ComponentApi } | null>(null);
  const api = liveApi?.id === entry.id ? liveApi.api : staticApi;

  useEffect(() => {
    setLiveApi(null);
    if (!import.meta.env.DEV) return;

    let active = true;
    const load = async () => {
      try {
        const response = await fetch(`/__starui/api?id=${encodeURIComponent(entry.id)}`, {
          cache: "no-store",
        });
        if (!response.ok) return;
        const payload = (await response.json()) as { api?: ComponentApi | null };
        if (active) setLiveApi({ id: entry.id, api: payload.api ?? undefined });
      } catch {
        /* 取不到时沿用构建期静态清单 */
      }
    };
    void load();
    import.meta.hot?.on("starui:api-updated", load);
    return () => {
      active = false;
      import.meta.hot?.off("starui:api-updated", load);
    };
  }, [entry.id]);

  const apiFieldCount =
    api?.sections.reduce((count, section) => count + section.fields.length, 0) ?? 0;

  return (
    <article key={entry.id} className="pg-page flex flex-col gap-6">
      <PageHeader
        size="lg"
        headingLevel={1}
        breadcrumbs={
          <nav aria-label="当前位置" className="flex items-center gap-2">
            <span className="rounded-full border border-[var(--star-border)] px-2.5 py-1">
              {groupLabel(entry.group)}
            </span>
            <span aria-hidden="true">/</span>
            <code className="font-mono">{entry.id}</code>
          </nav>
        }
        title={entry.name}
        description={entry.summary}
        actions={
          <CopyButton
            text={entry.code}
            label="复制源码"
            copiedLabel="已复制"
            failedLabel="复制失败"
            variant="outline"
            size="sm"
          />
        }
        meta={
          <>
            <span className="rounded-full border border-[var(--star-border)] px-2 py-0.5">
              {lineCount} 行源码
            </span>
            {api ? (
              <span className="rounded-full border border-[var(--star-border)] px-2 py-0.5 tabular-nums">
                {api.sections.length} 组 API · {apiFieldCount} 项
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--star-success)]" />
              HMR 已连接
            </span>
          </>
        }
      />

      <section
        aria-label={`${entry.name} 预览`}
        className="overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]"
      >
        <div className="flex min-h-10 flex-wrap items-center gap-2 border-b border-[var(--star-border)] px-3 py-2">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[var(--star-danger)]/75" />
            <span className="size-2 rounded-full bg-[var(--star-warning)]/75" />
            <span className="size-2 rounded-full bg-[var(--star-success)]/75" />
          </span>
          <span className="ml-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--star-fg-3)]">
            Preview
          </span>
          <code className="rounded-[var(--star-radius-xs)] bg-[var(--star-surface-2)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--star-fg-2)]">
            {entry.id}
          </code>
          <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] tabular-nums text-[var(--star-fg-3)]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--star-primary)]" />
            {viewport === "full" ? "全宽" : `${viewport}px`}
          </span>
        </div>

        <div
          data-star-scroll=""
          className="pg-stage min-h-[22rem]"
        >
          {viewport !== "full" ? <span className="pg-viewport-badge">{viewport}px</span> : null}
          <div
            className={cn(
              "mx-auto w-full min-w-0 transition-[max-width] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
              viewport !== "full" && "pg-canvas-bounded",
            )}
            style={{ maxWidth: viewport === "full" ? undefined : Number(viewport) }}
          >
            <Demo />
          </div>
        </div>
      </section>

      <section
        aria-label={`${entry.name} 源码与 API`}
        className="overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)]"
      >
        <Tabs defaultValue="api" variant="line" size="sm" className="gap-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-[var(--star-border)] px-4 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
                Inspector
              </span>
              <span className="hidden text-[10px] text-[var(--star-fg-3)] sm:inline">
                类型定义自动同步
              </span>
            </div>
            <TabsList className="ml-auto max-sm:w-full border-0">
              <TabsTrigger value="api">
                API
                {api ? <span className="ml-1.5 tabular-nums text-[var(--star-fg-3)]">{apiFieldCount}</span> : null}
              </TabsTrigger>
              <TabsTrigger value="source">
                源码
                <span className="ml-1.5 tabular-nums text-[var(--star-fg-3)]">{lineCount}</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="api" className="min-h-0">
            {api ? (
              <>
                <div
                  data-star-scroll=""
                  tabIndex={0}
                  className="max-h-[34rem] overflow-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                >
                  <table className="w-full min-w-[46rem] border-collapse text-left text-xs">
                    <thead>
                      <tr className="sticky top-0 z-10 bg-[var(--star-surface-2)] text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)]">
                        <th className="w-40 px-4 py-2 font-medium">属性</th>
                        <th className="w-64 px-4 py-2 font-medium">类型</th>
                        <th className="w-16 px-4 py-2 font-medium">必填</th>
                        <th className="w-28 px-4 py-2 font-medium">默认</th>
                        <th className="px-4 py-2 font-medium">说明</th>
                      </tr>
                    </thead>
                    {api.sections.map((section) => (
                      <tbody key={section.name}>
                        <tr>
                          <td colSpan={5} className="border-y border-[var(--star-border)] px-4 py-3">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                              <code className="font-mono text-xs font-semibold text-[var(--star-fg)]">
                                {section.name}
                              </code>
                              {section.inherits.length ? (
                                <span className="min-w-0 truncate text-[10px] text-[var(--star-fg-3)]">
                                  extends {section.inherits.join(" · ")}
                                </span>
                              ) : null}
                            </div>
                          </td>
                        </tr>
                        {section.fields.map((field) => (
                          <tr
                            key={field.name}
                            className="border-t border-[var(--star-border)] align-top"
                          >
                            <td className="px-4 py-2.5">
                              <code className="font-mono text-[11px] text-[var(--star-fg)]">
                                {field.name}
                              </code>
                            </td>
                            <td className="px-4 py-2.5">
                              <code className="whitespace-normal break-words font-mono text-[11px] leading-relaxed text-[var(--star-fg-2)]">
                                {field.type}
                              </code>
                            </td>
                            <td className="px-4 py-2.5">
                              <span
                                className={cn(
                                  "inline-flex rounded-full px-1.5 py-0.5 text-[10px]",
                                  field.required
                                    ? "bg-[var(--star-primary-soft)] text-[var(--star-primary)]"
                                    : "bg-[var(--star-surface-2)] text-[var(--star-fg-3)]",
                                )}
                              >
                                {field.required ? "是" : "否"}
                              </span>
                            </td>
                            <td className="px-4 py-2.5">
                              {field.defaultValue ? (
                                <code className="break-words font-mono text-[10px] text-[var(--star-fg-2)]">
                                  {field.defaultValue}
                                </code>
                              ) : (
                                <span className="text-[var(--star-fg-3)]">—</span>
                              )}
                            </td>
                            <td className="px-4 py-2.5 text-[11px] leading-relaxed text-[var(--star-fg-2)]">
                              {field.description ?? "—"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    ))}
                  </table>
                </div>
                <p className="border-t border-[var(--star-border)] px-4 py-3 text-[10px] leading-relaxed text-[var(--star-fg-3)]">
                  {api.nativeProps
                    ? "未列出的原生 DOM 属性会继续透传；表格内容由 TSX 类型定义自动生成。"
                    : "表格内容由 TSX 类型定义自动生成；受控属性请与对应回调成对使用。"}
                </p>
              </>
            ) : (
              <p className="px-4 py-8 text-xs text-[var(--star-fg-3)]">
                这个目录还没有导出的 *Props 类型；补充后保存文件会自动同步。
              </p>
            )}
          </TabsContent>

          <TabsContent value="source" className="min-h-0">
            <pre
              data-star-scroll=""
              tabIndex={0}
              className="max-h-[34rem] overflow-auto bg-[var(--star-surface-2)] px-5 py-4 text-[12px] leading-relaxed text-[var(--star-fg-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              <code>{entry.code}</code>
            </pre>
          </TabsContent>
        </Tabs>
      </section>

      <footer className="flex items-center justify-between gap-3 border-t border-[var(--star-border)] pt-6">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(prev.id)}
            className="group flex min-w-0 items-center gap-2 rounded-[var(--star-radius-sm)] px-2 py-2 text-left text-xs text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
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
            className="group flex min-w-0 items-center gap-2 rounded-[var(--star-radius-sm)] px-2 py-2 text-right text-xs text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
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

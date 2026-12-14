import {
  CopyButton,
  PageHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  cn,
} from "@heikeson/starui";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import componentApis, { type ComponentApi } from "virtual:star-api";
import componentExports from "virtual:star-exports";
import { useI18n } from "../i18n";
import { groupLabel, loadDemo, loadDemoCode, type DemoEntry } from "../registry";
import { describeCapabilities } from "./component-capabilities";
import type { ViewportId } from "./viewport-switch";

/** 只保留首字母大写的组件导出，过滤 hook、工具函数与变体对象 */
const PREFERRED_EXPORTS: Record<string, string[]> = {
  chart: ["Chart"],
  icon: ["Icon"],
  "code-block": ["CodeBlock", "CodeStyleProvider"],
  "theme-provider": ["ThemeProvider", "StylePackProvider", "useStylePacks"],
  calendar: ["Calendar", "CalendarAgenda"],
  image: ["Image", "ImageLightbox"],
  "sortable-tree": ["SortableTree"],
  sortable: ["Sortable"],
  "sortable-board": ["SortableBoard"],
  "split-pane": ["SplitPane", "SplitPaneMobile"],
  form: ["Form", "FormItem", "useForm"],
  toast: ["ToastProvider", "useToast"],
  pagination: ["Pagination"],
  time: ["Time"],
  background: ["Background"],
  "context-menu": ["ContextMenu"],
};

const UTILITY_EXPORT =
  /^(STAR_|BUILTIN_|DEFAULT_|build|move|normalize|collect|find|flatten|treeContains|isMenuItem|resolve|tokenize|split|format|backgroundImage|badgeVariants|buttonVariants|.*Registry$|.*Css$|.*StylePack$)/;

function componentExportsOf(id: string): string[] {
  const preferred = PREFERRED_EXPORTS[id];
  if (preferred) return preferred;
  const names = componentExports[id] ?? [];
  return names
    .filter((name) => /^[A-Z]/.test(name) && !/^use[A-Z]/.test(name))
    .filter((name) => !UTILITY_EXPORT.test(name))
    .slice(0, 8);
}

/**
 * 生成可直接粘贴的 import 语句。
 * 单组件目录用命名导入；多组件目录（如 image、tabs）一次列全，避免用户漏掉子组件。
 * @param id 组件目录 id
 * @returns import 语句
 */
function importStatement(id: string): string {
  const names = componentExportsOf(id);
  if (!names.length) return `import * as StarUI from "@heikeson/starui/${id}";`;
  return `import { ${names.join(", ")} } from "@heikeson/starui/${id}";`;
}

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
export function DemoDetail({
  entry,
  viewport,
  prev,
  next,
  onNavigate,
}: DemoDetailProps) {
  const { lang, isEn, t } = useI18n();
  const Demo = useMemo(() => lazy(() => loadDemo(entry)), [entry]);
  const [code, setCode] = useState<string | null>(null);
  const [codeLoading, setCodeLoading] = useState(false);
  const [codeError, setCodeError] = useState(false);
  const lineCount = code?.split("\n").length;
  const staticApi = componentApis[entry.id];
  const [apiQuery, setApiQuery] = useState("");
  const [liveApi, setLiveApi] = useState<{ id: string; api?: ComponentApi } | null>(null);
  // 实时接口可能暂时返回 null（新增目录、watcher 未就绪）；此时必须保留构建期清单，
  // 否则预览页会把已经存在的 Props 误判成“没有导出类型”。
  const api = liveApi?.id === entry.id ? (liveApi.api ?? staticApi) : staticApi;

  async function ensureCodeLoaded() {
    if (code !== null || codeLoading) return;
    setCodeLoading(true);
    setCodeError(false);
    try {
      setCode(await loadDemoCode(entry));
    } catch {
      setCodeError(true);
    } finally {
      setCodeLoading(false);
    }
  }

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
  const capabilities = describeCapabilities(api, lang);
  const apiKeyword = apiQuery.trim().toLowerCase();
  const filteredSections = api
    ? api.sections
        .map((section) => ({
          ...section,
          fields: section.fields.filter(
            (field) =>
              !apiKeyword ||
              `${field.name} ${field.type} ${field.description ?? ""} ${field.descriptionEn ?? ""}`
                .toLowerCase()
                .includes(apiKeyword),
          ),
        }))
        .filter((section) => section.fields.length > 0)
    : [];
  const filteredFieldCount = filteredSections.reduce(
    (count, section) => count + section.fields.length,
    0,
  );

  /**
   * 详情页可能很长，顶部给一组页内锚点，避免每次都要滚到底看 API。
   * 用 scrollIntoView 而不是 hash 跳转，保持当前组件路由不变。
   * @param id 目标区块
   */
  function jumpTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  /**
   * 按当前语言取 API 字段说明；英文优先用组件语言包，未收录时回落中文原文。
   * @param field 字段名与中英文说明
   * @returns 当前语言下的字段说明
   */
  function fieldDescription(field: {
    description?: string;
    descriptionEn?: string;
  }): string | undefined {
    if (!isEn) return field.description;
    return field.descriptionEn ?? field.description;
  }

  return (
    <article key={entry.id} className="pg-page flex flex-col gap-6">
      <PageHeader
        size="lg"
        headingLevel={1}
        breadcrumbs={
          <nav aria-label={t("当前位置", "Breadcrumb")} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate("overview")}
              title={t("返回组件概览", "Back to component overview")}
              className="rounded-full border border-[var(--star-border)] px-2.5 py-1 transition-colors hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              {groupLabel(entry.group, lang)}
            </button>
            <span aria-hidden="true">/</span>
            <code className="font-mono">{entry.id}</code>
          </nav>
        }
        title={entry.name}
        description={isEn ? entry.summaryEn : entry.summary}
        meta={
          <>
            <span className="rounded-full border border-[var(--star-border)] px-2 py-0.5">
              {lineCount === undefined
                ? t("源码按需加载", "Source loaded on demand")
                : t(`${lineCount} 行源码`, `${lineCount} lines`)}
            </span>
            {api ? (
              <span className="rounded-full border border-[var(--star-border)] px-2 py-0.5 tabular-nums">
                {t(
                  `${api.sections.length} 组 API · ${apiFieldCount} 项`,
                  `${api.sections.length} API groups · ${apiFieldCount} items`,
                )}
              </span>
            ) : null}
            {import.meta.env.DEV ? (
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[var(--star-success)]"
                />
                {t("HMR 已连接", "HMR connected")}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[var(--star-primary)]"
                />
                {t("静态清单", "Static manifest")}
              </span>
            )}
          </>
        }
      />

      <nav
        aria-label={t("页内导航", "On this page")}
        className="flex flex-wrap items-center gap-1.5 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface-2)] px-2 py-1.5"
      >
        <span className="px-1 text-[10px] uppercase tracking-[0.14em] text-[var(--star-fg-3)]">
          Jump
        </span>
        {[
          ["component-intro", t("介绍", "Intro")],
          ["component-preview", t("预览", "Preview")],
          ["component-inspector", t("API / 源码", "API / Source")],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => jumpTo(id)}
            className="rounded-full px-2.5 py-1 text-[11px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            {label}
          </button>
        ))}
        <span className="ml-auto hidden px-1 text-[10px] tabular-nums text-[var(--star-fg-3)] sm:block">
          {api
            ? t(`${apiFieldCount} 项属性`, `${apiFieldCount} props`)
            : t("API 待补", "API pending")}
        </span>
      </nav>

      <section
        id="component-intro"
        aria-labelledby="component-intro-heading"
        className="grid scroll-mt-24 grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)]"
      >
        <div className="min-w-0 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] px-4 py-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Introduction
          </p>
          <h2
            id="component-intro-heading"
            className="mt-1 text-base font-semibold text-[var(--star-fg)]"
          >
            {t("组件介绍", "Component intro")}
          </h2>
          <p className="mt-2 break-words text-xs leading-relaxed text-[var(--star-fg-2)]">
            {isEn ? entry.summaryEn : entry.summary}
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-[var(--star-fg-3)]">
            {isEn
              ? `Part of the "${groupLabel(entry.group, lang)}" group. `
              : `属于「${groupLabel(entry.group, lang)}」分组。`}
            {api
              ? isEn
                ? `It exposes ${apiFieldCount} programmable props; the main capabilities are grouped below.`
                : `当前公开 ${apiFieldCount} 项可编程属性，下面按语义归纳主要能力。`
              : t(
                  "预览、API 与源码使用同一份实现，补充 Props 后说明会自动出现。",
                  "Preview, API and source share one implementation; the summary appears automatically once Props are documented.",
                )}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <code className="min-w-0 flex-1 break-all rounded-[var(--star-radius-xs)] bg-[var(--star-surface-2)] px-2 py-1 font-mono text-[11px] leading-5 text-[var(--star-fg-2)]">
              {importStatement(entry.id)}
            </code>
            <CopyButton
              text={importStatement(entry.id)}
              label={t("复制", "Copy")}
              copiedLabel={t("已复制", "Copied")}
              failedLabel={t("失败", "Failed")}
              compact
              variant="ghost"
              size="sm"
            />
          </div>
        </div>

        <div className="min-w-0 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface-2)] px-4 py-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Feature Map
          </p>
          <h2 className="mt-1 text-base font-semibold text-[var(--star-fg)]">
            {t("功能概览", "Feature map")}
          </h2>
          {capabilities.length ? (
            <ul className="mt-3 flex flex-col gap-2">
              {capabilities.map((capability) => (
                <li key={capability.label} className="flex flex-wrap items-baseline gap-1.5">
                  <span className="rounded-full bg-[var(--star-surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--star-fg-2)]">
                    {capability.label}
                  </span>
                  <code className="min-w-0 break-words font-mono text-[10px] leading-relaxed text-[var(--star-fg-3)]">
                    {capability.fields.slice(0, 5).join(" · ")}
                    {capability.fields.length > 5 ? " …" : ""}
                  </code>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-xs leading-relaxed text-[var(--star-fg-3)]">
              {t(
                "该组件还没有可提取的 Props 类型。",
                "No extractable Props type has been found for this component yet.",
              )}
            </p>
          )}
        </div>
      </section>

      <section
        id="component-preview"
        aria-label={t(`${entry.name} 预览`, `${entry.name} preview`)}
        className="scroll-mt-24 overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-card)]"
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
            {viewport === "full" ? t("全宽", "Full width") : `${viewport}px`}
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
            <Suspense
              fallback={
                <div className="px-6 py-16 text-center text-sm text-[var(--star-fg-3)]">
                  {t("正在加载预览…", "Loading preview…")}
                </div>
              }
            >
              <Demo />
            </Suspense>
          </div>
        </div>
      </section>

      <section
        id="component-inspector"
        aria-label={t(`${entry.name} 源码与 API`, `${entry.name} source and API`)}
        className="scroll-mt-24 overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)]"
      >
        <Tabs
          defaultValue="api"
          variant="line"
          size="sm"
          className="gap-0"
          onValueChange={(value) => {
            if (value === "source") void ensureCodeLoaded();
          }}
        >
          <div className="flex flex-wrap items-center gap-3 border-b border-[var(--star-border)] px-4 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
                Inspector
              </span>
              <span className="hidden text-[10px] text-[var(--star-fg-3)] sm:inline">
                {t("类型定义自动同步", "Types synced automatically")}
              </span>
            </div>
            <TabsList className="ml-auto max-sm:w-full border-0">
              <TabsTrigger value="api">
                API
                {api ? <span className="ml-1.5 tabular-nums text-[var(--star-fg-3)]">{apiFieldCount}</span> : null}
              </TabsTrigger>
              <TabsTrigger value="source">
                {t("源码", "Source")}
                {lineCount !== undefined ? (
                  <span className="ml-1.5 tabular-nums text-[var(--star-fg-3)]">{lineCount}</span>
                ) : null}
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="api" className="min-h-0">
            {api ? (
              <>
                <div className="flex flex-wrap items-center gap-2 border-b border-[var(--star-border)] px-4 py-2">
                  <label className="relative flex h-8 min-w-0 flex-1 items-center sm:max-w-xs">
                    <span className="sr-only">{t("筛选 API 字段", "Filter API fields")}</span>
                    <input
                      type="search"
                      value={apiQuery}
                      onChange={(event) => setApiQuery(event.target.value)}
                      placeholder={t("筛选属性、类型或说明", "Filter props, types or descriptions")}
                      className="h-8 w-full rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] px-2.5 text-[11px] text-[var(--star-fg)] placeholder:text-[var(--star-fg-3)] focus-visible:border-[var(--star-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                    />
                  </label>
                  <span className="text-[10px] tabular-nums text-[var(--star-fg-3)]">
                    {apiKeyword
                      ? t(
                          `${filteredFieldCount} / ${apiFieldCount} 项`,
                          `${filteredFieldCount} / ${apiFieldCount} items`,
                        )
                      : t(`${apiFieldCount} 项`, `${apiFieldCount} items`)}
                  </span>
                  {apiKeyword ? (
                    <button
                      type="button"
                      onClick={() => setApiQuery("")}
                      className="rounded-full px-2 py-0.5 text-[10px] text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                    >
                      {t("清空", "Clear")}
                    </button>
                  ) : null}
                </div>
                <div className="pg-api-cards border-b border-[var(--star-border)] px-4 py-3">
                  {filteredSections.length ? (
                    <div className="flex flex-col gap-2">
                    {filteredSections.map((section) => (
                      <details
                        key={section.name}
                        open
                        className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface-2)]"
                      >
                        <summary className="flex cursor-pointer list-none flex-wrap items-baseline gap-x-2 gap-y-1 px-3 py-2.5 [&::-webkit-details-marker]:hidden">
                          <code className="font-mono text-[11px] font-semibold text-[var(--star-fg)]">
                            {section.name}
                          </code>
                          <span className="text-[10px] tabular-nums text-[var(--star-fg-3)]">
                            {t(`${section.fields.length} 项`, `${section.fields.length} items`)}
                          </span>
                          {section.inherits.length ? (
                            <span className="w-full break-words text-[10px] text-[var(--star-fg-3)]">
                              extends {section.inherits.join(" · ")}
                            </span>
                          ) : null}
                        </summary>
                        <ul className="m-0 flex list-none flex-col gap-2 border-t border-[var(--star-border)] p-3">
                          {section.fields.map((field) => (
                            <li
                              key={field.name}
                              className="rounded-[var(--star-radius-sm)] bg-[var(--star-surface)] px-3 py-2.5"
                            >
                              <div className="flex flex-wrap items-center gap-1.5">
                                <code className="break-all font-mono text-[11px] font-semibold text-[var(--star-fg)]">
                                  {field.name}
                                </code>
                                <span
                                  className={cn(
                                    "rounded-full px-1.5 py-0.5 text-[9px]",
                                    field.required
                                      ? "bg-[var(--star-primary-soft)] text-[var(--star-primary)]"
                                      : "bg-[var(--star-surface-2)] text-[var(--star-fg-3)]",
                                  )}
                                >
                                  {field.required ? t("必填", "Required") : t("可选", "Optional")}
                                </span>
                              </div>
                              <code className="mt-1.5 block break-words font-mono text-[10px] leading-relaxed text-[var(--star-fg-2)]">
                                {field.type}
                              </code>
                              {field.defaultValue ? (
                                <p className="mt-1 break-words text-[10px] leading-relaxed text-[var(--star-fg-3)]">
                                  {t("默认", "Default")}{" "}
                                  <code className="font-mono">{field.defaultValue}</code>
                                </p>
                              ) : null}
                              {fieldDescription(field) ? (
                                <p className="mt-1 text-[11px] leading-relaxed text-[var(--star-fg-2)]">
                                  {fieldDescription(field)}
                                </p>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </details>
                    ))}
                    </div>
                  ) : (
                    <p className="text-[11px] leading-relaxed text-[var(--star-fg-3)]">
                      {t(
                        `没有匹配「${apiQuery.trim()}」的字段。`,
                        `No fields match "${apiQuery.trim()}".`,
                      )}
                    </p>
                  )}
                </div>
                <div
                  data-star-scroll=""
                  tabIndex={0}
                  className="pg-api-table max-h-[34rem] overflow-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                >
                  <table className="w-full min-w-[46rem] border-collapse text-left text-xs">
                    <thead>
                      <tr className="sticky top-0 z-10 bg-[var(--star-surface-2)] text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)]">
                        <th className="w-40 px-4 py-2 font-medium">{t("属性", "Prop")}</th>
                        <th className="w-64 px-4 py-2 font-medium">{t("类型", "Type")}</th>
                        <th className="w-16 px-4 py-2 font-medium">{t("必填", "Required")}</th>
                        <th className="w-28 px-4 py-2 font-medium">{t("默认", "Default")}</th>
                        <th className="px-4 py-2 font-medium">{t("说明", "Description")}</th>
                      </tr>
                    </thead>
                    {filteredSections.map((section) => (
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
                                {field.required ? t("是", "Yes") : t("否", "No")}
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
                              {fieldDescription(field) ?? "—"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    ))}
                  </table>
                  {filteredSections.length === 0 ? (
                    <p className="px-4 py-6 text-[11px] text-[var(--star-fg-3)]">
                      {t(
                        `没有匹配「${apiQuery.trim()}」的字段。`,
                        `No fields match "${apiQuery.trim()}".`,
                      )}
                    </p>
                  ) : null}
                </div>
                <p className="border-t border-[var(--star-border)] px-4 py-3 text-[10px] leading-relaxed text-[var(--star-fg-3)]">
                  {api.nativeProps
                    ? t(
                        "未列出的原生 DOM 属性会继续透传；表格内容由 TSX 类型定义自动生成。",
                        "Unlisted native DOM attributes are forwarded; the table is generated from TSX types.",
                      )
                    : t(
                        "表格内容由 TSX 类型定义自动生成；受控属性请与对应回调成对使用。",
                        "The table is generated from TSX types; pair controlled props with their callbacks.",
                      )}
                </p>
              </>
            ) : (
              <div className="px-4 py-8">
                <p className="text-xs font-medium text-[var(--star-fg-2)]">
                  {isEn ? (
                    <>
                      No *Props type was found for <code className="font-mono">{entry.id}</code>.
                    </>
                  ) : (
                    <>
                      没有读到 <code className="font-mono">{entry.id}</code> 的 *Props 类型。
                    </>
                  )}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--star-fg-3)]">
                  {t(
                    "已尝试静态清单与实时接口。若源码刚新增 Props，请刷新页面；仍在运行旧 dev server 时重启一次即可重新生成清单。",
                    "Both the static manifest and the live endpoint were checked. Refresh the page if Props were just added; restart an older dev server to regenerate the manifest.",
                  )}
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="source" className="min-h-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--star-border)] px-3 py-2">
              <code className="min-w-0 break-all font-mono text-[11px] text-[var(--star-fg-3)]">
                {entry.id}.demo.tsx
              </code>
              <CopyButton
                text={code ?? ""}
                disabled={!code}
                label={
                  codeLoading
                    ? t("读取中", "Loading")
                    : t("复制源码", "Copy source")
                }
                copiedLabel={t("已复制", "Copied")}
                failedLabel={t("复制失败", "Copy failed")}
                compact
                variant="ghost"
                size="sm"
              />
            </div>
            <pre
              data-star-scroll=""
              tabIndex={0}
              className="max-h-[34rem] overflow-auto bg-[var(--star-surface-2)] px-5 py-4 text-[12px] leading-relaxed text-[var(--star-fg-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              <code>
                {code ??
                  (codeLoading
                    ? t("正在加载源码…", "Loading source…")
                    : codeError
                      ? t(
                          "源码加载失败。重新打开源码标签可重试。",
                          "Failed to load source. Reopen the Source tab to retry.",
                        )
                      : t(
                          "切换到源码标签后加载。",
                          "Loaded when the Source tab is opened.",
                        ))}
              </code>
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

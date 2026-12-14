import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CodeBlock,
  PageHeader,
  STAR_PALETTES,
  STAR_SURFACES,
} from "@heikeson/starui";
import { useI18n } from "../i18n";
import { demoGroups, demos } from "../registry";
import { taskEntries } from "./task-entries";

interface OverviewPageProps {
  /** 跳到某个组件详情 */
  onNavigate: (id: string) => void;
}

const GITHUB_URL = "https://github.com/heikeson/starui";
const GITHUB_ISSUES_URL = "https://github.com/heikeson/starui/issues";
const STYLE_PACK_COUNT = STAR_SURFACES.filter((name) => name !== "default").length;

const capabilities = [
  {
    title: "按需入口",
    titleEn: "On-demand entry",
    description:
      "根入口与组件子路径都能 tree-shake；样式分 Tailwind 与预编译两条入口，没装 Tailwind 也能直接用。",
    descriptionEn:
      "Both the root entry and component subpaths are tree-shakeable; styles ship as Tailwind and precompiled entries so they work without Tailwind.",
    meta: `${demos.length} 组件子路径`,
    metaEn: `${demos.length} component subpaths`,
  },
  {
    title: "令牌与样式包",
    titleEn: "Tokens & style packs",
    description: `颜色、圆角、字体、阴影和动效都走 --star-*；${STYLE_PACK_COUNT} 套材质包可注册、替换或按需注入。`,
    descriptionEn: `Colors, radii, fonts, shadows and motion all use --star-*; ${STYLE_PACK_COUNT} style packs can be registered, replaced or injected on demand.`,
    meta: "全量 --star-* 令牌",
    metaEn: "Full --star-* token set",
  },
  {
    title: "行为与可访问性",
    titleEn: "Behavior & accessibility",
    description:
      "受控 / 非受控、键盘、焦点归还、点外关闭、窄屏适配与 reduced-motion 属于组件契约。",
    descriptionEn:
      "Controlled / uncontrolled modes, keyboard support, focus return, outside-click dismissal, narrow screens and reduced-motion are part of the component contract.",
    meta: "交互状态内置",
    metaEn: "Interaction built in",
  },
  {
    title: "文档不漂移",
    titleEn: "Docs that don't drift",
    description:
      "API 表从 TSX Props 类型生成；data-star-* 钩子、包入口与契约都有自动化测试守卫。",
    descriptionEn:
      "API tables are generated from TSX Props types; data-star-* hooks, package entries and contracts are guarded by automated tests.",
    meta: "API 自动同步",
    metaEn: "API auto-synced",
  },
] as const;

const usageCode = `// 推荐：单组件子路径
import { Button } from "@heikeson/starui/button";

// 兼容：根入口现在也会按 chunk tree-shake
import { Button, Card } from "@heikeson/starui";

// 二选一：已有 Tailwind v4
import "@heikeson/starui/styles.css";
// 二选一：没有 Tailwind，改用预编译入口
// import "@heikeson/starui/styles.standalone.css";`;

const staticCode = `npm run preview:build
# 输出：preview/dist

npm run preview:serve
# 本地打开静态产物`;

/**
 * 预览站概览：介绍使用方式、设计契约、组件分组和构建信息。
 * @param props 详情页跳转回调
 * @returns 概览页面
 */
export function OverviewPage({ onNavigate }: OverviewPageProps) {
  const { lang, isEn, t } = useI18n();
  const [filter, setFilter] = useState("");
  const [groupFilter, setGroupFilter] = useState<string>("all");
  const [showAllGroups, setShowAllGroups] = useState(false);
  const keyword = filter.trim().toLowerCase();
  const groupOptions = useMemo(
    () =>
      demoGroups.map((group) => ({
        ...group,
        label: lang === "en" ? group.labelEn : group.label,
        hint: lang === "en" ? group.hintEn : group.hint,
        count: demos.filter((item) => item.group === group.id).length,
      })),
    [lang],
  );
  const groups = useMemo(
    () =>
      demoGroups
        .map((group) => ({
          ...group,
          label: lang === "en" ? group.labelEn : group.label,
          hint: lang === "en" ? group.hintEn : group.hint,
          items: demos.filter(
            (item) =>
              item.group === group.id &&
              (groupFilter === "all" || item.group === groupFilter) &&
              (!keyword ||
                `${item.name} ${item.id} ${item.summary} ${item.summaryEn}`
                  .toLowerCase()
                  .includes(keyword)),
          ),
        }))
        .filter((group) => group.items.length > 0),
    [keyword, groupFilter, lang],
  );
  const matched = groups.reduce((count, group) => count + group.items.length, 0);
  const catalogLimited = !keyword && groupFilter === "all" && !showAllGroups;
  const visibleGroups = catalogLimited ? groups.slice(0, 3) : groups;

  return (
    <article className="pg-page flex flex-col gap-8">
      <PageHeader
        size="lg"
        headingLevel={1}
        breadcrumbs={
          <span className="rounded-full border border-[var(--star-border)] px-2.5 py-1">
            StarUI / {t("概览", "Overview")}
          </span>
        }
        title={t(
          "组件、令牌与可验证的交互契约",
          "Components, tokens and verifiable interaction contracts",
        )}
        description={
          isEn
            ? `${demos.length} components, ${STAR_PALETTES.length} palettes and ${STYLE_PACK_COUNT} style packs. The playground shows each component's real demo, auto-generated API and source, and keeps the full catalog in static builds.`
            : `${demos.length} 个组件、${STAR_PALETTES.length} 套配色与 ${STYLE_PACK_COUNT} 套材质包。预览站呈现每个组件的真实 Demo、自动生成的 API 与源码，静态构建后仍保留完整组件目录。`
        }
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={() => onNavigate("guide")}>
              {t("安装与使用", "Install & usage")}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onNavigate(demos[0]?.id ?? "button")}
            >
              {t("开始浏览", "Start browsing")}
            </Button>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center rounded-[var(--star-radius-sm)] border border-[var(--star-border-strong)] px-3 text-xs font-medium text-[var(--star-fg)] transition-colors hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              {t("GitHub 仓库", "GitHub repository")}
            </a>
          </div>
        }
        meta={
          <>
            <Badge variant="success">React ≥ 18.2</Badge>
            <Badge variant="outline">{t("Tailwind v4 可选", "Tailwind v4 optional")}</Badge>
            <Badge variant="neutral">{t("ESM 子路径", "ESM subpaths")}</Badge>
            <Badge variant="primary">{t("静态可导出", "Static exportable")}</Badge>
          </>
        }
      />

      <section aria-labelledby="overview-tasks" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Start By Task
            </p>
            <h2 id="overview-tasks" className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
              {t("按任务找组件", "Find components by task")}
            </h2>
          </div>
          <span className="text-[11px] text-[var(--star-fg-3)]">
            {t("组件多的时候，先从要做的事开始", "With many components, start from what you want to do")}
          </span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {taskEntries.map((task) => (
            <div
              key={task.id}
              className="flex min-w-0 flex-col gap-2 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] px-3 py-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[13px] font-semibold text-[var(--star-fg)]">
                  {isEn ? task.titleEn : task.title}
                </h3>
                <span className="shrink-0 text-[10px] tabular-nums text-[var(--star-fg-3)]">
                  {t(`${task.components.length} 个`, `${task.components.length} items`)}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--star-fg-2)]">
                {isEn ? task.descriptionEn : task.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-1">
                {task.components.map((id) => {
                  const component = demos.find((item) => item.id === id);
                  if (!component) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onNavigate(id)}
                      className="rounded-full border border-[var(--star-border)] bg-[var(--star-surface-2)] px-2 py-0.5 text-[10px] text-[var(--star-fg-2)] transition-colors hover:border-[var(--star-border-strong)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                    >
                      {component.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="overview-capabilities" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Capabilities
            </p>
            <h2 id="overview-capabilities" className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
              {t("这套组件库提供什么", "What this library provides")}
            </h2>
          </div>
          <span className="hidden text-[11px] text-[var(--star-fg-3)] sm:block">
            {t("从源码到发布物的四层契约", "Four contract layers from source to published package")}
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {capabilities.map((item) => (
            <Card key={item.title} size="sm" className="h-full">
              <CardContent className="flex h-full flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--star-fg)]">
                    {isEn ? item.titleEn : item.title}
                  </h3>
                  <span className="shrink-0 text-[10px] text-[var(--star-fg-3)]">
                    {isEn ? item.metaEn : item.meta}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                  {isEn ? item.descriptionEn : item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Consumption
            </p>
            <h2 className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
              {t("按需引入", "Import on demand")}
            </h2>
          </div>
          <CodeBlock code={usageCode} language="tsx" maxHeight="220px" className="min-w-0" />
          <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
            {t("组件子路径为 ESM；CJS 继续使用根入口。样式包可用", "Component subpaths are ESM; CJS keeps using the root entry. Style packs can be imported separately via")}
            <code className="mx-1 font-mono text-[var(--star-fg-2)]">
              @heikeson/starui/style-packs/plain
            </code>
            {t("单独引入。", ".")}
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Static Output
            </p>
            <h2 className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
              {t("静态输出", "Static output")}
            </h2>
          </div>
          <CodeBlock code={staticCode} language="bash" maxHeight="220px" className="min-w-0" />
          <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
            {t(
              "构建使用 hash 路由，不需要服务端重写；API、源码和组件目录都会写进静态包。",
              "The build uses hash routing, so no server rewrites are needed; API data, source and the component catalog all ship in the static bundle.",
            )}
          </p>
          <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
            {t("第一次接入？先看", "New here? Start with")}
            <button
              type="button"
              onClick={() => onNavigate("guide")}
              className="mx-1 font-medium text-[var(--star-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            >
              {t("安装与使用", "Install & usage")}
            </button>
            {t("，里面有样式入口二选一和消费者技能。", ", which covers the two style entries and the consumer skill.")}
          </p>
        </div>
      </section>

      <section aria-labelledby="overview-catalog" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Catalog
            </p>
            <h2 id="overview-catalog" className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
              {t("组件目录", "Component catalog")}
            </h2>
          </div>
          <label className="relative flex h-9 w-full max-w-64 items-center">
            <span className="sr-only">{t("筛选组件", "Filter components")}</span>
            <input
              type="search"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder={t("按名称、用途筛选", "Filter by name or purpose")}
              className="h-9 w-full rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] px-3 text-xs text-[var(--star-fg)] placeholder:text-[var(--star-fg-3)] focus-visible:border-[var(--star-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
            />
          </label>
        </div>
        <p className="text-[11px] tabular-nums text-[var(--star-fg-3)]">
          {isEn
            ? keyword
              ? `${matched} matches · ${groups.length} groups`
              : `${groups.length} groups · ${demos.length} components`
            : keyword
              ? `${matched} 个匹配 · ${groups.length} 组`
              : `${groups.length} 组 · ${demos.length} 个组件`}
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setGroupFilter("all")}
            aria-pressed={groupFilter === "all"}
            className={
              groupFilter === "all"
                ? "inline-flex h-7 items-center rounded-full border border-[var(--star-primary)] bg-[var(--star-primary-soft)] px-2.5 text-[11px] font-medium text-[var(--star-primary)]"
                : "inline-flex h-7 items-center rounded-full border border-[var(--star-border)] px-2.5 text-[11px] text-[var(--star-fg-2)] transition-colors hover:border-[var(--star-border-strong)] hover:text-[var(--star-fg)]"
            }
          >
            {t("全部", "All")}
            <span className="ml-1 text-[10px] tabular-nums opacity-70">{demos.length}</span>
          </button>
          {groupOptions.map((group) => {
            const active = groupFilter === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setGroupFilter(group.id)}
                aria-pressed={active}
                title={group.hint}
                className={
                  active
                    ? "inline-flex h-7 items-center rounded-full border border-[var(--star-primary)] bg-[var(--star-primary-soft)] px-2.5 text-[11px] font-medium text-[var(--star-primary)]"
                    : "inline-flex h-7 items-center rounded-full border border-[var(--star-border)] px-2.5 text-[11px] text-[var(--star-fg-2)] transition-colors hover:border-[var(--star-border-strong)] hover:text-[var(--star-fg)]"
                }
              >
                {group.label}
                <span className="ml-1 text-[10px] tabular-nums opacity-70">{group.count}</span>
              </button>
            );
          })}
        </div>
        {groups.length === 0 ? (
          <p className="rounded-[var(--star-radius-lg)] border border-dashed border-[var(--star-border-strong)] px-4 py-8 text-xs text-[var(--star-fg-3)]">
            {t(
              `没有匹配「${filter.trim()}」的组件。`,
              `No components match "${filter.trim()}".`,
            )}
          </p>
        ) : (
          <div className="flex flex-col gap-6">
            {visibleGroups.map((group) => (
              <section key={group.id} className="flex flex-col gap-3">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="text-sm font-semibold text-[var(--star-fg)]">{group.label}</h3>
                  <span className="text-[10px] tabular-nums text-[var(--star-fg-3)]">
                    {t(`${group.items.length} 个`, `${group.items.length} items`)}
                  </span>
                  <span className="min-w-0 text-[11px] text-[var(--star-fg-3)]">{group.hint}</span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="group flex min-w-0 flex-col gap-1 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] px-3 py-2.5 text-left transition-[border-color,background-color,transform] duration-[var(--star-duration)] hover:-translate-y-0.5 hover:border-[var(--star-border-strong)] hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                    >
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-[13px] font-medium text-[var(--star-fg)]">
                          {item.name}
                        </span>
                        <code className="shrink-0 font-mono text-[10px] text-[var(--star-fg-3)]">
                          {item.id}
                        </code>
                      </span>
                      <span className="line-clamp-2 text-[11px] leading-relaxed text-[var(--star-fg-2)]">
                        {isEn ? item.summaryEn : item.summary}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            ))}
            {catalogLimited && groups.length > visibleGroups.length ? (
              <button
                type="button"
                onClick={() => setShowAllGroups(true)}
                className="flex h-11 items-center justify-center rounded-[var(--star-radius-md)] border border-dashed border-[var(--star-border-strong)] text-xs text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                {t(
                  `展开全部 ${groups.length} 组 · ${demos.length} 个组件`,
                  `Show all ${groups.length} groups · ${demos.length} components`,
                )}
              </button>
            ) : null}
            {!catalogLimited && groupFilter === "all" && showAllGroups ? (
              <button
                type="button"
                onClick={() => setShowAllGroups(false)}
                className="flex h-10 items-center justify-center rounded-[var(--star-radius-md)] border border-[var(--star-border)] text-xs text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                {t("收起目录", "Collapse catalog")}
              </button>
            ) : null}
          </div>
        )}
      </section>

      <section
        aria-labelledby="overview-repo"
        className="flex flex-col gap-3 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
      >
        <div className="min-w-0">
          <h2 id="overview-repo" className="text-sm font-semibold text-[var(--star-fg)]">
            {t("源码与反馈", "Source & feedback")}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "StarUI 使用 MIT 许可，源码、变更记录与问题反馈都在 GitHub。",
              "StarUI is MIT licensed; source, changelog and issue tracking live on GitHub.",
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center rounded-[var(--star-radius-sm)] border border-[var(--star-border-strong)] px-3 font-mono text-[11px] text-[var(--star-fg)] transition-colors hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            github.com/heikeson/starui
          </a>
          <a
            href={GITHUB_ISSUES_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center rounded-[var(--star-radius-sm)] border border-[var(--star-border-strong)] px-3 text-xs font-medium text-[var(--star-fg)] transition-colors hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            {t("问题反馈", "Report an issue")}
          </a>
        </div>
      </section>
    </article>
  );
}

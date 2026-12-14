import {
  AppShell,
  Badge,
  Button,
  Grid,
  PageHeader,
  Progress,
  Stat,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 应用框架：顶栏、侧栏、内容与页脚槽位组合成完整工作台。 */
export function AppShellDemo() {
  const { t } = useI18n();
  const navItems = [
    { label: t("总览", "Overview"), active: true },
    { label: t("构建", "Builds"), active: false },
    { label: t("成员", "Members"), active: false },
    { label: t("设置", "Settings"), active: false },
  ];

  return (
    <AppShell
      aria-label={t("项目工作台示例", "Project workspace example")}
      className="h-[38rem] min-h-0 overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] shadow-[var(--star-shadow-card)]"
      headerHeight="3.5rem"
      sidebarWidth="11rem"
      contentWidth="full"
      contentPadding="md"
      mobileSidebar="row"
      header={
        <div className="flex h-full items-center gap-3 px-3">
          <span className="grid size-7 place-items-center rounded-[8px] bg-[var(--star-fg)] text-[11px] font-semibold text-[var(--star-bg)]">
            S
          </span>
          <span className="min-w-0 truncate text-sm font-semibold">Star Console</span>
          <Badge variant="success" className="ml-1">
            healthy
          </Badge>
          <Button size="sm" className="ml-auto">
            {t("新建构建", "New build")}
          </Button>
        </div>
      }
      sidebar={
        <nav className="flex flex-col gap-1 p-2" aria-label={t("示例菜单", "Example menu")}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={`#${item.label}`}
              className={
                item.active
                  ? "rounded-[var(--star-radius-sm)] bg-[var(--star-primary-soft)] px-3 py-2 text-xs font-medium text-[var(--star-primary)]"
                  : "rounded-[var(--star-radius-sm)] px-3 py-2 text-xs text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]"
              }
              onClick={(event) => event.preventDefault()}
            >
              {item.label}
            </a>
          ))}
          <div className="pg-app-shell-usage mt-auto rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface-2)] p-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--star-fg-3)]">
              {t("本月用量", "Monthly usage")}
            </p>
            <p className="mt-2 text-lg font-semibold tabular-nums">64%</p>
            <Progress value={64} label={t("本月构建用量", "Monthly build usage")} className="mt-2" />
          </div>
        </nav>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-[10px] text-[var(--star-fg-3)]">
          <span>StarUI AppShell</span>
          <span>
            {t(
              "侧栏可左右切换 · header / content / footer 均可替换",
              "Sidebar switches sides · header / content / footer are all replaceable",
            )}
          </span>
        </div>
      }
    >
      <PageHeader
        breadcrumbs={<span>{t("项目 / production", "Project / production")}</span>}
        title={t("交付总览", "Delivery overview")}
        description={t(
          "把构建状态、成功率和近 24 小时流量集中在一个工作台。",
          "Build status, success rate, and traffic over the last 24 hours in one workspace.",
        )}
        actions={
          <>
            <Button size="sm" variant="outline">
              {t("查看日志", "View logs")}
            </Button>
            <Button size="sm">{t("发布版本", "Publish release")}</Button>
          </>
        }
        meta={
          <>
            <Badge variant="primary">main</Badge>
            <span>{t("最后部署于 12:42", "Last deployed at 12:42")}</span>
          </>
        }
      />

      <Grid minColumnWidth="10.5rem" gap="0.75rem" className="mt-5">
        <Stat
          bordered
          label={t("构建成功率", "Build success rate")}
          value="98.6%"
          trend="up"
          delta="+1.8%"
          description={t("近 30 次构建", "Last 30 builds")}
        />
        <Stat
          bordered
          label={t("平均构建时长", "Avg build duration")}
          value="3m 24s"
          trend="down"
          trendTone="success"
          delta="-18s"
          description={t("缓存命中率 82%", "82% cache hit rate")}
        />
        <Stat
          bordered
          label={t("活跃成员", "Active members")}
          value="18"
          suffix="/ 24"
          description={t("本周有提交记录", "Committed this week")}
        />
      </Grid>

      <section className="mt-4 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold">{t("最近部署", "Recent deployments")}</p>
          <span className="text-[10px] text-[var(--star-fg-3)]">
            {t("main · 3 条记录", "main · 3 records")}
          </span>
        </div>
        <div className="mt-3 flex flex-col divide-y divide-[var(--star-border)]">
          {[
            [
              "v2.4.1",
              t("feat: 主题预设与容器组件", "feat: theme presets and container components"),
              t("成功", "Success"),
            ],
            [
              "v2.4.0",
              t("fix: 选择器自动上翻", "fix: select flips upward automatically"),
              t("成功", "Success"),
            ],
            [
              "v2.3.8",
              t("chore: 更新令牌文档", "chore: update token docs"),
              t("回滚", "Rolled back"),
            ],
          ].map(([version, title, state], index) => (
            <div key={version} className="flex items-center gap-3 py-2 first:pt-0 last:pb-0">
              <span className="w-12 shrink-0 font-mono text-[10px] text-[var(--star-fg-3)]">
                {version}
              </span>
              <span className="min-w-0 flex-1 truncate text-[11px] text-[var(--star-fg-2)]">
                {title}
              </span>
              <Badge variant={index === 2 ? "warning" : "success"}>{state}</Badge>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

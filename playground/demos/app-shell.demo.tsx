import {
  AppShell,
  Badge,
  Button,
  Grid,
  PageHeader,
  Progress,
  Stat,
} from "@heikeson/starui";

const NAV_ITEMS = [
  { label: "总览", active: true },
  { label: "构建", active: false },
  { label: "成员", active: false },
  { label: "设置", active: false },
];

/** 应用框架：顶栏、侧栏、内容与页脚槽位组合成完整工作台。 */
export function AppShellDemo() {
  return (
    <AppShell
      aria-label="项目工作台示例"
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
            新建构建
          </Button>
        </div>
      }
      sidebar={
        <nav className="flex flex-col gap-1 p-2" aria-label="示例菜单">
          {NAV_ITEMS.map((item) => (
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
              本月用量
            </p>
            <p className="mt-2 text-lg font-semibold tabular-nums">64%</p>
            <Progress value={64} label="本月构建用量" className="mt-2" />
          </div>
        </nav>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-[10px] text-[var(--star-fg-3)]">
          <span>StarUI AppShell</span>
          <span>侧栏可左右切换 · header / content / footer 均可替换</span>
        </div>
      }
    >
      <PageHeader
        breadcrumbs={<span>项目 / production</span>}
        title="交付总览"
        description="把构建状态、成功率和近 24 小时流量集中在一个工作台。"
        actions={
          <>
            <Button size="sm" variant="outline">
              查看日志
            </Button>
            <Button size="sm">发布版本</Button>
          </>
        }
        meta={
          <>
            <Badge variant="primary">main</Badge>
            <span>最后部署于 12:42</span>
          </>
        }
      />

      <Grid minColumnWidth="10.5rem" gap="0.75rem" className="mt-5">
        <Stat
          bordered
          label="构建成功率"
          value="98.6%"
          trend="up"
          delta="+1.8%"
          description="近 30 次构建"
        />
        <Stat
          bordered
          label="平均构建时长"
          value="3m 24s"
          trend="down"
          trendTone="success"
          delta="-18s"
          description="缓存命中率 82%"
        />
        <Stat
          bordered
          label="活跃成员"
          value="18"
          suffix="/ 24"
          description="本周有提交记录"
        />
      </Grid>

      <section className="mt-4 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold">最近部署</p>
          <span className="text-[10px] text-[var(--star-fg-3)]">main · 3 条记录</span>
        </div>
        <div className="mt-3 flex flex-col divide-y divide-[var(--star-border)]">
          {[
            ["v2.4.1", "feat: 主题预设与容器组件", "成功"],
            ["v2.4.0", "fix: 选择器自动上翻", "成功"],
            ["v2.3.8", "chore: 更新令牌文档", "回滚"],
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

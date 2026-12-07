import { Badge, Button, Icon, Input, Toolbar } from "@heikeson/starui";

/** 工具栏：横向滚动、换行与纵向操作列。 */
export function ToolbarDemo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold">表格操作条</h3>
            <p className="mt-1 text-[11px] text-[var(--star-fg-3)]">
              空间不足时横向滚动，焦点仍可逐个到达。
            </p>
          </div>
          <Badge variant="primary">surface</Badge>
        </div>
        <Toolbar variant="surface" label="表格操作">
          <Button size="sm">新增</Button>
          <Button size="sm" variant="outline">导入</Button>
          <Button size="sm" variant="outline">导出</Button>
          <span aria-hidden="true" className="h-5 w-px shrink-0 bg-[var(--star-border)]" />
          <Input size="sm" placeholder="搜索记录" aria-label="搜索记录" className="w-40" />
          <span aria-hidden="true" className="h-5 w-px shrink-0 bg-[var(--star-border)]" />
          <Button size="sm" variant="ghost">批量编辑</Button>
          <Button size="sm" variant="ghost">归档</Button>
          <div className="ml-auto flex shrink-0 items-center gap-2 pl-2">
            <Badge variant="neutral">12 条</Badge>
            <Button size="icon" aria-label="刷新">
              <Icon size={14}>
                <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" />
              </Icon>
            </Button>
          </div>
        </Toolbar>
      </section>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">窄容器滚动</h3>
            <span className="font-mono text-[10px] text-[var(--star-fg-3)]">scrollable</span>
          </div>
          <div className="max-w-[17rem] rounded-[var(--star-radius-md)] border border-dashed border-[var(--star-border-strong)] p-1">
            <Toolbar variant="soft" size="sm" label="窄容器工具栏">
              {["概览", "活动", "成员", "账单", "日志", "设置"].map((item) => (
                <Button key={item} size="sm" variant="ghost" className="shrink-0">
                  {item}
                </Button>
              ))}
            </Toolbar>
          </div>
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">纵向操作</h3>
            <span className="font-mono text-[10px] text-[var(--star-fg-3)]">vertical</span>
          </div>
          <Toolbar orientation="vertical" variant="surface" label="纵向操作" className="w-36">
            <Button size="sm" variant="ghost">重命名</Button>
            <Button size="sm" variant="ghost">移动</Button>
            <Button size="sm" variant="ghost">分享</Button>
            <span aria-hidden="true" className="my-1 h-px w-full bg-[var(--star-border)]" />
            <Button size="sm" variant="ghost" className="text-[var(--star-danger)]">
              删除
            </Button>
          </Toolbar>
        </section>
      </div>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">换行模式</h3>
          <span className="font-mono text-[10px] text-[var(--star-fg-3)]">wrap</span>
        </div>
        <Toolbar wrap variant="soft" size="sm" label="换行工具栏">
          {Array.from({ length: 10 }, (_, index) => (
            <Button key={index} size="sm" variant="outline">
              操作 {index + 1}
            </Button>
          ))}
        </Toolbar>
      </section>
    </div>
  );
}

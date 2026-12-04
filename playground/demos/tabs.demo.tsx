import { Tabs, TabsContent, TabsList, TabsTrigger } from "@heikeson/starui";

/** 标签页：选中指示条滑动切换，方向键同样可用；面板用 hidden 保留状态。 */
export function TabsDemo() {
  return (
    <div className="flex flex-col gap-6">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="activity">活动</TabsTrigger>
          <TabsTrigger value="settings">设置</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-3">
          <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs text-[var(--star-fg-3)]">组件</dt>
              <dd className="font-medium tabular-nums">14</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--star-fg-3)]">测试</dt>
              <dd className="font-medium tabular-nums">5</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--star-fg-3)]">令牌</dt>
              <dd className="font-medium tabular-nums">--star-*</dd>
            </div>
          </dl>
        </TabsContent>

        <TabsContent value="activity" className="text-sm leading-relaxed text-[var(--star-fg-2)]">
          面板未选中时只是 hidden，不会卸载，输入内容与滚动位置都能保留。
        </TabsContent>

        <TabsContent value="settings" className="text-sm leading-relaxed text-[var(--star-fg-2)]">
          用 <code className="rounded bg-[var(--star-surface-2)] px-1">value</code> +
          <code className="rounded bg-[var(--star-surface-2)] px-1">onValueChange</code> 即可切到受控模式。
        </TabsContent>
      </Tabs>

      <div className="flex flex-col gap-2">
        <p className="text-xs text-[var(--star-fg-3)]">
          <code className="rounded bg-[var(--star-surface-2)] px-1">animated=&#123;false&#125;</code>：不渲染指示条，选中项直接换底色
        </p>
        <Tabs defaultValue="day" animated={false}>
          <TabsList>
            <TabsTrigger value="day">日</TabsTrigger>
            <TabsTrigger value="week">周</TabsTrigger>
            <TabsTrigger value="month">月</TabsTrigger>
          </TabsList>
          <TabsContent value="day" className="text-sm text-[var(--star-fg-2)]">
            按日统计
          </TabsContent>
          <TabsContent value="week" className="text-sm text-[var(--star-fg-2)]">
            按周统计
          </TabsContent>
          <TabsContent value="month" className="text-sm text-[var(--star-fg-2)]">
            按月统计
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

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
        <p className="text-xs text-[var(--star-fg-3)]">多标签：窄屏（320）下占满宽度并横向滚动，滚动条为 4px 细条</p>
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">全部</TabsTrigger>
            <TabsTrigger value="draft">草稿</TabsTrigger>
            <TabsTrigger value="review">待审核</TabsTrigger>
            <TabsTrigger value="published">已发布</TabsTrigger>
            <TabsTrigger value="archived">已归档</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="text-sm text-[var(--star-fg-2)]">
            共 128 条
          </TabsContent>
          <TabsContent value="draft" className="text-sm text-[var(--star-fg-2)]">
            草稿 12 条
          </TabsContent>
          <TabsContent value="review" className="text-sm text-[var(--star-fg-2)]">
            待审核 5 条
          </TabsContent>
          <TabsContent value="published" className="text-sm text-[var(--star-fg-2)]">
            已发布 108 条
          </TabsContent>
          <TabsContent value="archived" className="text-sm text-[var(--star-fg-2)]">
            已归档 3 条
          </TabsContent>
        </Tabs>
      </div>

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

      <div className="grid gap-4 lg:grid-cols-3">
        <Tabs defaultValue="a" variant="line" size="sm">
          <TabsList>
            <TabsTrigger value="a">line</TabsTrigger>
            <TabsTrigger value="b">小号</TabsTrigger>
          </TabsList>
          <TabsContent value="a" className="text-xs text-[var(--star-fg-2)]">line 外观</TabsContent>
          <TabsContent value="b" className="text-xs text-[var(--star-fg-2)]">size=sm</TabsContent>
        </Tabs>
        <Tabs defaultValue="a" variant="card" size="lg">
          <TabsList>
            <TabsTrigger value="a">card</TabsTrigger>
            <TabsTrigger value="b">大号</TabsTrigger>
          </TabsList>
          <TabsContent value="a" className="text-xs text-[var(--star-fg-2)]">card 外观</TabsContent>
          <TabsContent value="b" className="text-xs text-[var(--star-fg-2)]">size=lg</TabsContent>
        </Tabs>
        <Tabs defaultValue="a" orientation="vertical">
          <TabsList>
            <TabsTrigger value="a">纵向</TabsTrigger>
            <TabsTrigger value="b">导航</TabsTrigger>
          </TabsList>
          <TabsContent value="a" className="text-xs text-[var(--star-fg-2)]">orientation=vertical</TabsContent>
          <TabsContent value="b" className="text-xs text-[var(--star-fg-2)]">方向键上下切换</TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@heikeson/starui";

/** 标签页：左右方向键切换，面板用 hidden 保留状态。 */
export function TabsDemo() {
  return (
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
  );
}

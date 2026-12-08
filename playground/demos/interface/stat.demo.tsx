import { Grid, Icon, Stat } from "@heikeson/starui";

/** 指标：数值、趋势、语义语气、图标与加载态。 */
export function StatDemo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Grid minColumnWidth="11.5rem" gap="0.75rem">
        <Stat
          bordered
          label="月度经常性收入"
          value="¥428k"
          trend="up"
          delta="+12.4%"
          description="相比上月，净收入口径"
          icon={
            <Icon size={16}>
              <path d="M4 19V5M4 19h16M8 15l4-5 3 3 5-7" />
            </Icon>
          }
        />
        <Stat
          bordered
          tone="success"
          label="可用性"
          value="99.98"
          suffix="%"
          trend="flat"
          delta="30 天"
          description="SLO 目标 99.95%"
        />
        <Stat
          bordered
          tone="danger"
          label="未处理告警"
          value="7"
          trend="down"
          trendTone="success"
          delta="-3"
          description="其中 2 条为高优先级"
        />
        <Stat bordered loading label="同步中的指标" value="—" description="稍后自动刷新" />
      </Grid>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">尺寸与趋势覆盖</h3>
          <span className="font-mono text-[10px] text-[var(--star-fg-3)]">
            trendTone=&quot;danger&quot;
          </span>
        </div>
        <Grid minColumnWidth="12rem" gap="0.75rem">
          <div className="rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-4">
            <Stat size="sm" label="响应时间" value="182" suffix="ms" trend="up" delta="+9ms" />
          </div>
          <div className="rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-4">
            <Stat label="转化率" value="6.2" suffix="%" trend="up" delta="+0.8%" tone="primary" />
          </div>
          <div className="rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-4">
            <Stat
              label="单位成本"
              value="0.42"
              prefix="$"
              trend="up"
              trendTone="danger"
              delta="+6%"
            />
          </div>
          <div className="rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-4">
            <Stat size="lg" label="累计请求" value="18.4M" trend="up" delta="+2.1M" />
          </div>
        </Grid>
      </section>
    </div>
  );
}

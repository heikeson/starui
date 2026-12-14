import { Grid, Icon, Stat } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 指标：数值、趋势、语义语气、图标与加载态。 */
export function StatDemo() {
  const { t } = useI18n();
  return (
    <div className="flex w-full flex-col gap-4">
      <Grid minColumnWidth="11.5rem" gap="0.75rem">
        <Stat
          bordered
          label={t("月度经常性收入", "Monthly recurring revenue")}
          value="¥428k"
          trend="up"
          delta="+12.4%"
          description={t("相比上月，净收入口径", "Net revenue basis, compared with last month")}
          icon={
            <Icon size={16}>
              <path d="M4 19V5M4 19h16M8 15l4-5 3 3 5-7" />
            </Icon>
          }
        />
        <Stat
          bordered
          tone="success"
          label={t("可用性", "Availability")}
          value="99.98"
          suffix="%"
          trend="flat"
          delta={t("30 天", "30 days")}
          description={t("SLO 目标 99.95%", "SLO target 99.95%")}
        />
        <Stat
          bordered
          tone="danger"
          label={t("未处理告警", "Unresolved alerts")}
          value="7"
          trend="down"
          trendTone="success"
          delta="-3"
          description={t("其中 2 条为高优先级", "2 of them are high priority")}
        />
        <Stat
          bordered
          loading
          label={t("同步中的指标", "Syncing metric")}
          value="—"
          description={t("稍后自动刷新", "Refreshes automatically shortly")}
        />
      </Grid>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">{t("尺寸与趋势覆盖", "Sizes and trend overrides")}</h3>
          <span className="font-mono text-[10px] text-[var(--star-fg-3)]">
            trendTone=&quot;danger&quot;
          </span>
        </div>
        <Grid minColumnWidth="12rem" gap="0.75rem">
          <div className="rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-4">
            <Stat size="sm" label={t("响应时间", "Response time")} value="182" suffix="ms" trend="up" delta="+9ms" />
          </div>
          <div className="rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-4">
            <Stat label={t("转化率", "Conversion rate")} value="6.2" suffix="%" trend="up" delta="+0.8%" tone="primary" />
          </div>
          <div className="rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-4">
            <Stat
              label={t("单位成本", "Unit cost")}
              value="0.42"
              prefix="$"
              trend="up"
              trendTone="danger"
              delta="+6%"
            />
          </div>
          <div className="rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-4">
            <Stat size="lg" label={t("累计请求", "Total requests")} value="18.4M" trend="up" delta="+2.1M" />
          </div>
        </Grid>
      </section>
    </div>
  );
}

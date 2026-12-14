import { Badge, Grid, Stat } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 网格布局：固定列数、auto-fit 与密集回填。 */
export function GridDemo() {
  const { t } = useI18n();

  return (
    <div className="flex w-full flex-col gap-4">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold">
              {t("自适应列宽", "Adaptive column width")}
            </h3>
            <p className="mt-1 text-[11px] text-[var(--star-fg-3)]">
              {t(
                "每个指标至少 10.5rem，空间不足时自动折行。",
                "Each metric is at least 10.5rem wide and wraps automatically when space runs out.",
              )}
            </p>
          </div>
          <Badge variant="primary">minColumnWidth</Badge>
        </div>
        <Grid minColumnWidth="10.5rem" gap="0.75rem">
          <Stat
            bordered
            size="sm"
            label={t("请求", "Requests")}
            value="2.4M"
            delta="+12%"
            trend="up"
          />
          <Stat
            bordered
            size="sm"
            label={t("错误率", "Error rate")}
            value="0.08%"
            delta="-0.02%"
            trend="down"
            trendTone="success"
          />
          <Stat bordered size="sm" label="P95" value="182ms" delta="+9ms" trend="up" trendTone="danger" />
          <Stat
            bordered
            size="sm"
            label={t("节点", "Nodes")}
            value="12"
            description={t("3 个可用区", "3 availability zones")}
          />
        </Grid>
      </section>

      <div className="pg-demo-grid">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">{t("固定三列", "Fixed three columns")}</h3>
            <span className="font-mono text-[10px] text-[var(--star-fg-3)]">columns=3</span>
          </div>
          <Grid columns={3} gap="0.5rem">
            {Array.from({ length: 9 }, (_, index) => (
              <div
                key={index}
                className="grid aspect-square place-items-center rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] text-xs tabular-nums text-[var(--star-fg-3)]"
              >
                {String(index + 1).padStart(2, "0")}
              </div>
            ))}
          </Grid>
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">{t("密集回填", "Dense backfill")}</h3>
            <span className="font-mono text-[10px] text-[var(--star-fg-3)]">dense</span>
          </div>
          <Grid columns={4} dense gap="0.5rem">
            {[
              ["col-span-2 row-span-2", "A"],
              ["", "B"],
              ["", "C"],
              ["col-span-2", "D"],
              ["", "E"],
              ["", "F"],
            ].map(([span, label]) => (
              <div
                key={label}
                className={`grid min-h-12 place-items-center rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-primary-soft)] text-xs font-semibold text-[var(--star-primary)] ${span}`}
              >
                {label}
              </div>
            ))}
          </Grid>
        </section>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Segmented } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 分段控件：受控、尺寸、图标与等分模式。 */
export function SegmentedDemo() {
  const { t } = useI18n();
  const [range, setRange] = useState("7d");
  const [view, setView] = useState("chart");

  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Controlled
            </p>
            <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">{t("统计区间", "Date range")}</h3>
          </div>
          <Segmented
            options={[
              { value: "24h", label: t("24 小时", "24 hours") },
              { value: "7d", label: t("7 天", "7 days") },
              { value: "30d", label: t("30 天", "30 days") },
              { value: "90d", label: t("90 天", "90 days"), disabled: true },
            ]}
            value={range}
            onValueChange={setRange}
          />
        </div>
        <p className="mt-4 text-xs text-[var(--star-fg-2)]">
          {t("当前选择：", "Current selection: ")}
          <span className="ml-1 font-mono text-[var(--star-fg)]">{range}</span>
        </p>
      </div>

      <div className="pg-demo-grid">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Icons
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">{t("带图标的视图切换", "View switch with icons")}</h3>
          <Segmented
            className="mt-4"
            value={view}
            onValueChange={setView}
            options={[
              {
                value: "chart",
                label: t("图表", "Chart"),
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 19h16M7 16V9m5 7V5m5 11v-5" strokeLinecap="round" />
                  </svg>
                ),
              },
              {
                value: "table",
                label: t("表格", "Table"),
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="4" y="5" width="16" height="14" rx="2" />
                    <path d="M4 10h16M10 10v9" />
                  </svg>
                ),
              },
              {
                value: "feed",
                label: t("动态", "Feed"),
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M6 7h12M6 12h12M6 17h8" strokeLinecap="round" />
                  </svg>
                ),
              },
            ]}
          />
          <p className="mt-4 text-xs text-[var(--star-fg-2)]">
            {t("当前视图：", "Current view: ")}
            {view}
          </p>
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Sizes
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">{t("三档尺寸与等分", "Three sizes and equal widths")}</h3>
          <div className="mt-4 flex flex-col gap-3">
            <Segmented
              size="sm"
              defaultValue="a"
              options={[
                { value: "a", label: t("小", "S") },
                { value: "b", label: t("中", "M") },
                { value: "c", label: t("大", "L") },
              ]}
            />
            <Segmented
              size="md"
              defaultValue="a"
              options={[
                { value: "a", label: t("日", "Day") },
                { value: "b", label: t("周", "Week") },
                { value: "c", label: t("月", "Month") },
              ]}
            />
            <Segmented
              size="lg"
              block
              defaultValue="a"
              options={[
                { value: "a", label: t("左栏", "Left") },
                { value: "b", label: t("双栏", "Split") },
                { value: "c", label: t("右栏", "Right") },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

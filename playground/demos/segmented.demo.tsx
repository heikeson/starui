import { useState } from "react";
import { Segmented } from "@heikeson/starui";

const RANGE_OPTIONS = [
  { value: "24h", label: "24 小时" },
  { value: "7d", label: "7 天" },
  { value: "30d", label: "30 天" },
  { value: "90d", label: "90 天", disabled: true },
];

/** 分段控件：受控、尺寸、图标与等分模式。 */
export function SegmentedDemo() {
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
            <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">统计区间</h3>
          </div>
          <Segmented options={RANGE_OPTIONS} value={range} onValueChange={setRange} />
        </div>
        <p className="mt-4 text-xs text-[var(--star-fg-2)]">
          当前选择：
          <span className="ml-1 font-mono text-[var(--star-fg)]">{range}</span>
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Icons
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">带图标的视图切换</h3>
          <Segmented
            className="mt-4"
            value={view}
            onValueChange={setView}
            options={[
              {
                value: "chart",
                label: "图表",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 19h16M7 16V9m5 7V5m5 11v-5" strokeLinecap="round" />
                  </svg>
                ),
              },
              {
                value: "table",
                label: "表格",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="4" y="5" width="16" height="14" rx="2" />
                    <path d="M4 10h16M10 10v9" />
                  </svg>
                ),
              },
              {
                value: "feed",
                label: "动态",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M6 7h12M6 12h12M6 17h8" strokeLinecap="round" />
                  </svg>
                ),
              },
            ]}
          />
          <p className="mt-4 text-xs text-[var(--star-fg-2)]">当前视图：{view}</p>
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Sizes
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">三档尺寸与等分</h3>
          <div className="mt-4 flex flex-col gap-3">
            <Segmented
              size="sm"
              defaultValue="a"
              options={[
                { value: "a", label: "小" },
                { value: "b", label: "中" },
                { value: "c", label: "大" },
              ]}
            />
            <Segmented
              size="md"
              defaultValue="a"
              options={[
                { value: "a", label: "日" },
                { value: "b", label: "周" },
                { value: "c", label: "月" },
              ]}
            />
            <Segmented
              size="lg"
              block
              defaultValue="a"
              options={[
                { value: "a", label: "左栏" },
                { value: "b", label: "双栏" },
                { value: "c", label: "右栏" },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

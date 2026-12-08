import { DescriptionList, Tag } from "@heikeson/starui";

/** 键值表：单列、两列、三列与分隔线版式。 */
export function DescriptionListDemo() {
  return (
    <div className="grid w-full max-w-4xl gap-4">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          Horizontal
        </p>
        <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">部署信息</h3>
        <DescriptionList
          className="mt-4"
          columns={2}
          bordered
          items={[
            { label: "项目", value: "starui" },
            { label: "环境", value: <Tag size="small">production</Tag> },
            { label: "提交", value: <span className="font-mono text-xs">cd35855</span> },
            { label: "构建耗时", value: "42.8s" },
            { label: "域名", value: "ui.heikeson.com" },
            { label: "最近部署", value: "2026-12-08 12:40" },
          ]}
          tabular
        />
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Vertical
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">窄屏友好的标签在上</h3>
          <DescriptionList
            className="mt-4"
            layout="vertical"
            columns={2}
            size="sm"
            items={[
              { label: "浏览器", value: "Chrome 142" },
              { label: "视口", value: "1440 × 900" },
              { label: "主题", value: "青瓷 · 亮色" },
              { label: "语言", value: "zh-CN" },
            ]}
          />
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Span
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">跨列的长文本</h3>
          <DescriptionList
            className="mt-4"
            columns={2}
            size="sm"
            items={[
              { label: "版本", value: "0.5.0" },
              { label: "状态", value: "已发布" },
              {
                label: "摘要",
                value:
                  "本次补齐 SortableTree、SplitPane 与 ContextMenu，并同步预览分组与 API 清单。",
                span: 2,
              },
            ]}
          />
        </section>
      </div>
    </div>
  );
}

import { DescriptionList, Tag } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 键值表：单列、两列、三列与分隔线版式。 */
export function DescriptionListDemo() {
  const { t } = useI18n();

  return (
    <div className="grid w-full max-w-4xl gap-4">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          Horizontal
        </p>
        <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
          {t("部署信息", "Deployment info")}
        </h3>
        <DescriptionList
          className="mt-4"
          columns={2}
          bordered
          items={[
            { label: t("项目", "Project"), value: "starui" },
            { label: t("环境", "Environment"), value: <Tag size="small">production</Tag> },
            { label: t("提交", "Commit"), value: <span className="font-mono text-xs">cd35855</span> },
            { label: t("构建耗时", "Build time"), value: "42.8s" },
            { label: t("域名", "Domain"), value: "ui.heikeson.com" },
            { label: t("最近部署", "Last deploy"), value: "2026-12-08 12:40" },
          ]}
          tabular
        />
      </section>

      <div className="pg-demo-grid">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Vertical
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("窄屏友好的标签在上", "Labels on top, narrow-screen friendly")}
          </h3>
          <DescriptionList
            className="mt-4"
            layout="vertical"
            columns={2}
            size="sm"
            items={[
              { label: t("浏览器", "Browser"), value: "Chrome 142" },
              { label: t("视口", "Viewport"), value: "1440 × 900" },
              { label: t("主题", "Theme"), value: t("青瓷 · 亮色", "Celadon · light") },
              { label: t("语言", "Language"), value: "zh-CN" },
            ]}
          />
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Span
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("跨列的长文本", "Long text spanning columns")}
          </h3>
          <DescriptionList
            className="mt-4"
            columns={2}
            size="sm"
            items={[
              { label: t("版本", "Version"), value: "0.5.0" },
              { label: t("状态", "Status"), value: t("已发布", "Released") },
              {
                label: t("摘要", "Summary"),
                value: t(
                  "本次补齐 SortableTree、SplitPane 与 ContextMenu，并同步预览分组与 API 清单。",
                  "This release adds SortableTree, SplitPane and ContextMenu, and syncs the preview groups and API list.",
                ),
                span: 2,
              },
            ]}
          />
        </section>
      </div>
    </div>
  );
}

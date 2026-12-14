import { Badge, Button, PageHeader, ScrollArea } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 页面头部：完整信息层级、居中对齐与吸顶形态。 */
export function PageHeaderDemo() {
  const { t } = useI18n();
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <PageHeader
          breadcrumbs={
            <nav aria-label={t("示例面包屑", "Example breadcrumbs")} className="flex items-center gap-2">
              <span>{t("工作区", "Workspace")}</span>
              <span aria-hidden="true">/</span>
              <span>{t("财务", "Finance")}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--star-fg)]">{t("发票", "Invoices")}</span>
            </nav>
          }
          eyebrow="Finance"
          title={t("发票管理", "Invoice management")}
          description={t(
            "集中处理待开票、已发送与逾期账单，操作记录会保留 180 天。",
            "Handle pending, sent, and overdue invoices in one place; activity logs are kept for 180 days.",
          )}
          actions={
            <>
              <Button size="sm" variant="outline">
                {t("导出", "Export")}
              </Button>
              <Button size="sm">{t("创建发票", "Create invoice")}</Button>
            </>
          }
          meta={
            <>
              <Badge variant="info">{t("37 待处理", "37 pending")}</Badge>
              <Badge variant="warning">{t("4 逾期", "4 overdue")}</Badge>
              <span>{t("自动对账已开启", "Auto-reconciliation enabled")}</span>
            </>
          }
        />
      </div>

      <div className="pg-demo-grid">
        <div className="overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)]">
          <ScrollArea maxHeight="14rem" size="thin" className="p-5">
            <PageHeader
              sticky
              size="sm"
              headingLevel={2}
              eyebrow="Scrollable"
              title={t("吸顶页头", "Sticky header")}
              bordered
              actions={<Button size="sm" variant="outline">{t("筛选", "Filter")}</Button>}
            />
            <div className="mt-4 flex flex-col gap-2 text-xs text-[var(--star-fg-2)]">
              {Array.from({ length: 8 }, (_, index) => (
                <p key={index} className="rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-2">
                  {t(
                    `滚动内容 ${index + 1} · 页头保持在容器顶部`,
                    `Scroll content ${index + 1} · Header stays at the top of the container`,
                  )}
                </p>
              ))}
            </div>
          </ScrollArea>
        </div>

        <div className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
          <PageHeader
            align="center"
            size="sm"
            headingLevel={2}
            eyebrow="Release"
            title={t("v2.4.1 已准备发布", "v2.4.1 ready to release")}
            description={t(
              "12 个组件变更，已通过全量类型检查与组件用例。",
              "12 component changes passed full type checks and component tests.",
            )}
            meta={
              <>
                <Badge variant="success">verify passed</Badge>
                <span>{t("构建于 3 分钟前", "Built 3 minutes ago")}</span>
              </>
            }
            actions={
              <>
                <Button size="sm" variant="outline">{t("查看变更", "View changes")}</Button>
                <Button size="sm">{t("发布", "Publish")}</Button>
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}

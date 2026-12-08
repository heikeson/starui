import { Badge, Button, PageHeader, ScrollArea } from "@heikeson/starui";

/** 页面头部：完整信息层级、居中对齐与吸顶形态。 */
export function PageHeaderDemo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <PageHeader
          breadcrumbs={
            <nav aria-label="示例面包屑" className="flex items-center gap-2">
              <span>工作区</span>
              <span aria-hidden="true">/</span>
              <span>财务</span>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--star-fg)]">发票</span>
            </nav>
          }
          eyebrow="Finance"
          title="发票管理"
          description="集中处理待开票、已发送与逾期账单，操作记录会保留 180 天。"
          actions={
            <>
              <Button size="sm" variant="outline">
                导出
              </Button>
              <Button size="sm">创建发票</Button>
            </>
          }
          meta={
            <>
              <Badge variant="info">37 待处理</Badge>
              <Badge variant="warning">4 逾期</Badge>
              <span>自动对账已开启</span>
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
              title="吸顶页头"
              bordered
              actions={<Button size="sm" variant="outline">筛选</Button>}
            />
            <div className="mt-4 flex flex-col gap-2 text-xs text-[var(--star-fg-2)]">
              {Array.from({ length: 8 }, (_, index) => (
                <p key={index} className="rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-2">
                  滚动内容 {index + 1} · 页头保持在容器顶部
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
            title="v2.4.1 已准备发布"
            description="12 个组件变更，已通过全量类型检查与组件用例。"
            meta={
              <>
                <Badge variant="success">verify passed</Badge>
                <span>构建于 3 分钟前</span>
              </>
            }
            actions={
              <>
                <Button size="sm" variant="outline">查看变更</Button>
                <Button size="sm">发布</Button>
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}

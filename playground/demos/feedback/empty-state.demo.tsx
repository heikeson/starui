import { Button, EmptyState } from "@heikeson/starui";

/** 空状态：默认虚线圆 + 自定义图标，配合一个主操作。 */
export function EmptyStateDemo() {
  return (
    <div className="flex flex-col gap-4">
      <EmptyState
        title="还没有部署记录"
        description="连上仓库后，每次推送都会自动出现在这里。"
        action={<Button size="sm">连接仓库</Button>}
      />
      <EmptyState compact title="没有匹配项" description="换个关键词试试。" />
      <EmptyState variant="inline" title="行内空态" description="适合表格或列表内部。" />
      <EmptyState
        variant="card"
        size="sm"
        title="卡片空态"
        description="带实线边框与卡片阴影。"
        action={<Button size="sm" type="default">新建</Button>}
      />
    </div>
  );
}

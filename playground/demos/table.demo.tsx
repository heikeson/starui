import { Tag, Table, type TableColumn } from "@heikeson/starui";

interface DeployRow {
  id: string;
  name: string;
  branch: string;
  status: "成功" | "失败" | "进行中";
  duration: string;
}

const ROWS: DeployRow[] = Array.from({ length: 13 }, (_, index) => ({
  id: String(index + 1),
  name: `deploy-${String(index + 1).padStart(3, "0")}`,
  branch: index % 3 === 0 ? "main" : `feature/${index}`,
  status: index % 5 === 3 ? "失败" : index % 7 === 0 ? "进行中" : "成功",
  duration: `${1 + (index % 3)}m ${10 + index}s`,
}));

const TONE = { 成功: "success", 失败: "danger", 进行中: "warning" } as const;


const columns: TableColumn<DeployRow>[] = [
  { key: "name", title: "部署", width: "10rem" },
  {
    key: "branch",
    title: "分支",
    width: "14rem",
    render: (row) => <code className="text-xs text-[var(--star-fg-2)]">{row.branch}</code>,
  },
  {
    key: "status",
    title: "状态",
    width: "8rem",
    render: (row) => (
      <Tag size="small" color={TONE[row.status]}>
        {row.status}
      </Tag>
    ),
  },
  { key: "duration", title: "耗时", align: "right", width: "6rem" },
];

/** 表格：虚线分行、hover 整行铺底，开启客户端分页时底部自动接分页器。 */
export function TableDemo() {
  return (
    <Table
      columns={columns}
      dataSource={ROWS}
      rowKey={(row) => row.id}
      pagination={{ pageSize: 5 }}
      className="w-full"
    />
  );
}

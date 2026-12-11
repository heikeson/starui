import { useState } from "react";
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
  { key: "name", title: "部署", width: "10rem", sortable: true },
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
  { key: "duration", title: "耗时", align: "right", width: "6rem", sortable: true },
];

/** 表格：虚线分行、hover 整行铺底，开启客户端分页时底部自动接分页器。 */
export function TableDemo() {
  const [selected, setSelected] = useState<Array<string | number>>([]);

  return (
    <div className="flex flex-col gap-5">
      <Table
        columns={columns}
        dataSource={ROWS}
        rowKey={(row) => row.id}
        pagination={{ pageSize: 5 }}
        searchable
        searchPlaceholder="搜索部署 / 分支"
        toolbar={<Tag>共 {ROWS.length} 条</Tag>}
        className="w-full"
      />

      <p className="text-xs text-[var(--star-fg-3)]">
        size=sm · striped · bordered · stickyHeader · rowSelection · sortable · expandable；已选 {selected.length} 行
      </p>
      <Table
        size="sm"
        striped
        bordered
        stickyHeader
        sortable
        columns={columns}
        dataSource={ROWS}
        rowKey={(row) => row.id}
        rowSelection={{ selectedRowKeys: selected, onChange: (keys) => setSelected(keys) }}
        expandable={{
          expandedRowRender: (row) => (
            <div className="text-xs text-[var(--star-fg-2)]">
              {row.name} 的分支为 {row.branch}，耗时 {row.duration}。
            </div>
          ),
        }}
        maxHeight="18rem"
        className="w-full"
      />
    </div>
  );
}

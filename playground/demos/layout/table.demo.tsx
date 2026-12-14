import { useState } from "react";
import { Tag, Table, type TableColumn } from "@heikeson/starui";
import { useI18n } from "../../i18n";

type DeployStatus = "成功" | "失败" | "进行中";

interface DeployRow {
  id: string;
  name: string;
  branch: string;
  status: DeployStatus;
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

/** 状态值的英文文案，中文直接用状态字面量 */
const STATUS_EN: Record<DeployStatus, string> = {
  成功: "Success",
  失败: "Failed",
  进行中: "Running",
};

/** 表格：虚线分行、hover 整行铺底，开启客户端分页时底部自动接分页器。 */
export function TableDemo() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<Array<string | number>>([]);

  const columns: TableColumn<DeployRow>[] = [
    { key: "name", title: t("部署", "Deploy"), width: "10rem", sortable: true },
    {
      key: "branch",
      title: t("分支", "Branch"),
      width: "14rem",
      render: (row) => <code className="text-xs text-[var(--star-fg-2)]">{row.branch}</code>,
    },
    {
      key: "status",
      title: t("状态", "Status"),
      width: "8rem",
      render: (row) => (
        <Tag size="small" color={TONE[row.status]}>
          {t(row.status, STATUS_EN[row.status])}
        </Tag>
      ),
    },
    { key: "duration", title: t("耗时", "Duration"), align: "right", width: "6rem", sortable: true },
  ];

  return (
    <div className="flex flex-col gap-5">
      <Table
        columns={columns}
        dataSource={ROWS}
        rowKey={(row) => row.id}
        pagination={{ pageSize: 5 }}
        searchable
        searchPlaceholder={t("搜索部署 / 分支", "Search deployments / branches")}
        toolbar={<Tag>{t(`共 ${ROWS.length} 条`, `${ROWS.length} rows`)}</Tag>}
        className="w-full"
      />

      <p className="text-xs text-[var(--star-fg-3)]">
        {t(
          `size=sm · striped · bordered · stickyHeader · rowSelection · sortable · expandable；已选 ${selected.length} 行`,
          `size=sm · striped · bordered · stickyHeader · rowSelection · sortable · expandable; ${selected.length} selected`,
        )}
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
              {t(
                `${row.name} 的分支为 ${row.branch}，耗时 ${row.duration}。`,
                `${row.name} runs on branch ${row.branch} and took ${row.duration}.`,
              )}
            </div>
          ),
        }}
        maxHeight="18rem"
        className="w-full"
      />
    </div>
  );
}

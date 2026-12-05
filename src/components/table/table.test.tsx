import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Table, type TableColumn } from "./table";

interface Row {
  id: string;
  name: string;
  status: string;
}

const columns: TableColumn<Row>[] = [
  { key: "name", title: "名称" },
  { key: "status", title: "状态", align: "right" },
];

const rows: Row[] = [
  { id: "1", name: "部署 A", status: "成功" },
  { id: "2", name: "部署 B", status: "失败" },
];

describe("Table", () => {
  it("渲染表头与数据行", () => {
    render(<Table columns={columns} dataSource={rows} rowKey={(row) => row.id} />);

    expect(screen.getByRole("columnheader", { name: "名称" })).toBeVisible();
    expect(screen.getByText("部署 A")).toBeVisible();
    expect(screen.getByText("部署 B")).toBeVisible();
  });

  it("空数据时显示占位", () => {
    render(<Table columns={columns} dataSource={[]} empty="还没有记录" />);

    expect(screen.getByText("还没有记录")).toBeVisible();
  });

  it("客户端分页按 pageSize 切片并可翻页", async () => {
    const many: Row[] = Array.from({ length: 12 }, (_, index) => ({
      id: String(index + 1),
      name: `部署 ${index + 1}`,
      status: "成功",
    }));

    render(
      <Table
        columns={columns}
        dataSource={many}
        rowKey={(row) => row.id}
        pagination={{ pageSize: 5 }}
      />,
    );

    expect(screen.getByText("部署 5")).toBeVisible();
    expect(screen.queryByText("部署 6")).toBeNull();

    await userEvent.click(screen.getByRole("button", { name: "下一页" }));

    expect(screen.getByText("部署 6")).toBeVisible();
  });
});

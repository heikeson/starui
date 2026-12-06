import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { Table, type TableColumn } from "./table";

interface Row {
  id: string;
  name: string;
  duration: number;
}

const ROWS: Row[] = [
  { id: "1", name: "deploy-1", duration: 30 },
  { id: "2", name: "deploy-2", duration: 10 },
  { id: "3", name: "deploy-3", duration: 20 },
];

const COLUMNS: TableColumn<Row>[] = [
  { key: "name", title: "部署" },
  { key: "duration", title: "耗时", sortable: true },
];

describe("Table 进阶能力", () => {
  it("行选择回写 keys 与 rows", () => {
    const onChange = vi.fn();
    render(
      <Table
        columns={COLUMNS}
        dataSource={ROWS}
        rowKey={(row) => row.id}
        rowSelection={{ onChange }}
      />,
    );
    fireEvent.click(screen.getByRole("checkbox", { name: "选择第 1 行" }));
    expect(onChange).toHaveBeenCalledWith(["1"], [ROWS[0]]);
    expect(screen.getByRole("checkbox", { name: "选择第 1 行" }).closest("tr")).toHaveAttribute(
      "data-state",
      "selected",
    );
  });

  it("sortable 点击表头切换升降序", () => {
    const { container } = render(<Table columns={COLUMNS} dataSource={ROWS} rowKey={(row) => row.id} />);
    const sortButton = screen.getByRole("button", { name: /耗时/ });
    fireEvent.click(sortButton);
    let rows = within(container.querySelector("tbody") as HTMLElement).getAllByRole("row");
    expect(rows[0]).toHaveTextContent("deploy-2");
    expect(sortButton.querySelector("[data-star-sort-icon]")).not.toHaveClass("rotate-180");
    fireEvent.click(sortButton);
    rows = within(container.querySelector("tbody") as HTMLElement).getAllByRole("row");
    expect(rows[0]).toHaveTextContent("deploy-1");
    expect(sortButton.querySelector("[data-star-sort-icon]")).toHaveClass("rotate-180");
  });

  it("expandable 展开行渲染自定义内容", async () => {
    const { container } = render(
      <Table
        columns={COLUMNS}
        dataSource={ROWS}
        rowKey={(row) => row.id}
        expandable={{ expandedRowRender: (row) => <span>详情 {row.name}</span> }}
      />,
    );
    fireEvent.click(screen.getAllByRole("button", { name: "展开行" })[0]);
    expect(screen.getByText("详情 deploy-1")).toBeVisible();
    await waitFor(() =>
      expect(container.querySelector("[data-star-table-expand-row]")).toHaveAttribute(
        "data-state",
        "open",
      ),
    );
  });

  it("striped / bordered / stickyHeader 写入标记", () => {
    const { container } = render(
      <Table columns={COLUMNS} dataSource={ROWS} rowKey={(row) => row.id} striped bordered stickyHeader />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute("data-striped", "true");
    expect(root).toHaveAttribute("data-bordered", "true");
    expect(container.querySelector("thead")).toHaveClass("sticky");
  });

  it("选择与展开列的表头和表体保持同一对齐方式", () => {
    const { container } = render(
      <Table
        columns={COLUMNS}
        dataSource={ROWS}
        rowKey={(row) => row.id}
        rowSelection={{}}
        expandable={{ expandedRowRender: (row) => row.name }}
        bordered
      />,
    );
    const headerCells = container.querySelectorAll("thead th");
    const bodyCells = container.querySelectorAll("tbody tr")[0].children;

    for (const index of [0, 1]) {
      expect(headerCells[index]).toHaveClass("text-center", "align-middle");
      expect(bodyCells[index]).toHaveClass("text-center", "align-middle");
      expect(headerCells[index]).toHaveClass("border");
      expect(bodyCells[index]).toHaveClass("border");
    }
  });

  it("maxHeight 让表体在内部滚动", () => {
    const { container } = render(
      <Table columns={COLUMNS} dataSource={ROWS} rowKey={(row) => row.id} maxHeight="12rem" />,
    );
    const scroll = container.querySelector("[data-star-table-scroll]") as HTMLElement;

    expect(container.firstElementChild).toHaveClass("min-w-0");
    expect(scroll.style.maxHeight).toBe("12rem");
    expect(scroll).toHaveClass("min-w-0");
    expect(scroll).toHaveClass("overflow-auto");
    expect(container.querySelector("table")).toHaveClass("min-w-max");
    expect(scroll).not.toHaveClass("overscroll-contain");
  });
});

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { DescriptionList } from "./description-list";

describe("DescriptionList", () => {
  it("用 dl / dt / dd 渲染键值对", () => {
    const { container } = render(
      <DescriptionList
        items={[
          { label: "项目", value: "starui" },
          { label: "环境", value: "production" },
        ]}
      />,
    );

    expect(container.querySelector("dl")).toBeInTheDocument();
    expect(screen.getByText("项目").tagName).toBe("DT");
    expect(screen.getByText("starui").tagName).toBe("DD");
    expect(container.querySelectorAll("dt")).toHaveLength(2);
    expect(container.querySelectorAll("dd")).toHaveLength(2);
  });

  it("列数与版式写进 data 属性，跨列条目按列数夹取", () => {
    const { container } = render(
      <DescriptionList
        columns={3}
        layout="vertical"
        bordered
        items={[
          { label: "A", value: "1" },
          { label: "B", value: "2", span: 2 },
        ]}
      />,
    );
    const root = container.querySelector("dl") as HTMLElement;
    const rows = container.querySelectorAll("dl > div");

    expect(root).toHaveAttribute("data-layout", "vertical");
    expect(root).toHaveAttribute("data-columns", "3");
    expect(root.className).toContain("[&>div]:border-b");
    expect(rows[1]).toHaveAttribute("data-span", "2");
    expect(rows[0]).toHaveAttribute("data-span", "1");
  });

  it("跨列不会超过当前列数", () => {
    const { container } = render(
      <DescriptionList
        columns={2}
        items={[{ label: "A", value: "1", span: 3 }]}
      />,
    );

    expect(container.querySelector("[data-star-description-row]")).toHaveAttribute(
      "data-span",
      "2",
    );
  });

  it("单列分隔线用 divide-y，不会在行内断开", () => {
    const { container } = render(
      <DescriptionList bordered items={[{ label: "A", value: "1" }]} />,
    );

    expect((container.querySelector("dl") as HTMLElement).className).toContain("divide-y");
  });

  it("tabular 只影响数值排版", () => {
    const { container } = render(
      <DescriptionList tabular items={[{ label: "耗时", value: "42.8s" }]} />,
    );

    expect(container.querySelector("dd")?.className).toContain("tabular-nums");
  });
});

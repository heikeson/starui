import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Timeline } from "./timeline";

const items = [
  { id: "a", time: "09:10", title: "打标签", tone: "success" as const },
  { id: "b", time: "09:26", title: "构建", description: "全部通过" },
  { id: "c", time: "09:41", title: "灰度", tone: "warning" as const },
];

describe("Timeline", () => {
  it("按顺序渲染时间、标题与说明，节点带语气", () => {
    const { container } = render(<Timeline items={items} />);
    const listItems = screen.getAllByRole("listitem");

    expect(listItems).toHaveLength(3);
    expect(listItems[0]).toHaveTextContent("09:10");
    expect(listItems[0]).toHaveTextContent("打标签");
    expect(listItems[0]).toHaveAttribute("data-tone", "success");
    expect(screen.getByText("全部通过")).toBeInTheDocument();
    expect(container.querySelector("ol")).toHaveAttribute("data-time-position", "start");
  });

  it("reverse 反转顺序，pending 追加进行中一行", () => {
    render(<Timeline items={items} reverse pending="等待生效…" />);
    const listItems = screen.getAllByRole("listitem");

    expect(listItems).toHaveLength(4);
    expect(listItems[0]).toHaveTextContent("灰度");
    expect(listItems[3]).toHaveTextContent("等待生效…");
  });

  it("时间列可放右侧", () => {
    const { container } = render(<Timeline items={items} timePosition="end" size="sm" />);
    const root = container.querySelector("ol") as HTMLElement;

    expect(root).toHaveAttribute("data-time-position", "end");
    expect(root).toHaveAttribute("data-size", "sm");
    expect(root.querySelector("li")?.getAttribute("style")).toContain("minmax(0, 1fr)");
  });
});

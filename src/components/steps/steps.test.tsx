import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Steps } from "./steps";

const items = [
  { title: "填写信息" },
  { title: "校验配置" },
  { title: "首次构建" },
  { title: "上线" },
];

describe("Steps", () => {
  it("当前步带 aria-current，完成态与待办态正确", () => {
    render(<Steps items={items} current={1} />);
    const listItems = screen.getAllByRole("listitem");

    expect(listItems[0]).toHaveAttribute("data-state", "finish");
    expect(listItems[1]).toHaveAttribute("data-state", "process");
    expect(listItems[1]).toHaveAttribute("aria-current", "step");
    expect(listItems[2]).toHaveAttribute("data-state", "wait");
    expect(listItems[1]).not.toHaveAttribute("aria-current", "false");
  });

  it("出错态只改当前步", () => {
    render(<Steps items={items} current={2} status="error" />);

    expect(screen.getAllByRole("listitem")[2]).toHaveAttribute("data-state", "error");
  });

  it("clickable 只放行已到达的步骤", async () => {
    const onChange = vi.fn();
    render(<Steps items={items} current={2} clickable onChange={onChange} />);

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
    await userEvent.click(buttons[0]);
    expect(onChange).toHaveBeenCalledWith(0);
  });

  it("纵向渲染说明与序号", () => {
    render(
      <Steps
        direction="vertical"
        items={[
          { title: "解析", description: "读取 frontmatter" },
          { title: "构建" },
        ]}
        current={0}
      />,
    );

    expect(screen.getByText("读取 frontmatter")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});

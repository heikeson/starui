import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Command, CommandDialog, type CommandItem } from "./command";

const ITEMS: CommandItem[] = [
  { id: "new", label: "新建文章", group: "内容", shortcut: "N" },
  { id: "archive", label: "打开归档", group: "页面" },
  { id: "delete", label: "删除文章", group: "内容", disabled: true },
  { id: "settings", label: "站点设置", group: "设置", keywords: ["配置"] },
];

describe("Command", () => {
  it("输入后按主文案过滤", async () => {
    const { container } = render(<Command items={ITEMS} />);
    await userEvent.type(screen.getByRole("combobox"), "归档");

    expect(screen.getByRole("option", { name: /打开\s*归档/ })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /新建文章/ })).not.toBeInTheDocument();
    expect(container.querySelector("mark")).toHaveTextContent("归档");
  });

  it("通过 live region 播报结果数", () => {
    render(<Command items={ITEMS} />);
    expect(screen.getByRole("status")).toHaveTextContent("4 个结果");
  });

  it("禁用项不进入方向键序列，Enter 选择当前项", async () => {
    const onSelect = vi.fn();
    render(<Command items={ITEMS} onSelect={onSelect} />);
    const input = screen.getByRole("combobox");

    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("option", { name: /打开\s*归档/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await userEvent.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "archive" }));
  });

  it("无匹配时显示空态，加载时显示加载文案", () => {
    const { rerender } = render(<Command items={ITEMS} defaultQuery="不存在" />);
    expect(screen.getByText("没有匹配的结果")).toBeInTheDocument();

    rerender(<Command items={[]} loading loadingText="搜索中…" />);
    expect(screen.getByText("搜索中…")).toBeInTheDocument();
  });

  it("shouldFilter=false 时保留全部条目，由外部控制结果", async () => {
    render(<Command items={ITEMS} shouldFilter={false} />);
    await userEvent.type(screen.getByRole("combobox"), "任意词");
    expect(screen.getAllByRole("option")).toHaveLength(ITEMS.length);
  });

  it("自定义渲染拿到 active 与 query", async () => {
    render(
      <Command
        items={[{ id: "one", label: "第一项" }]}
        renderItem={(item, state) => (
          <span>
            {item.label}-{state.active ? "激活" : "未激活"}
          </span>
        )}
      />,
    );

    expect(screen.getByRole("option", { name: /第一项-激活/ })).toBeInTheDocument();
  });
});

describe("CommandDialog", () => {
  it("打开后聚焦输入框并可选择条目", async () => {
    const onOpenChange = vi.fn();
    const onSelect = vi.fn();
    render(
      <CommandDialog
        open
        onOpenChange={onOpenChange}
        title="全局搜索"
        items={ITEMS}
        onSelect={onSelect}
      />,
    );

    const input = screen.getByRole("combobox", { name: "全局搜索" });
    await waitFor(() => expect(input).toHaveFocus());
    await userEvent.click(screen.getByRole("option", { name: /站点设置/ }));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "settings" }));
  });
});

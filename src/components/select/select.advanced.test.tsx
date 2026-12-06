import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Select } from "./select";

const OPTIONS = [
  { value: "main", label: "main" },
  { value: "dev", label: "dev" },
  { value: "release", label: "release" },
];

describe("Select 进阶能力", () => {
  it("multiple 点击选项累加数组", () => {
    const onValueChange = vi.fn();
    render(<Select multiple options={OPTIONS} onValueChange={onValueChange} label="分支" />);
    fireEvent.click(screen.getByRole("combobox", { name: "分支" }));
    fireEvent.click(screen.getByRole("option", { name: "main" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["main"]);
    fireEvent.click(screen.getByRole("option", { name: "dev" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["main", "dev"]);
  });

  it("searchable 过滤选项", () => {
    render(<Select searchable options={OPTIONS} label="分支" />);
    fireEvent.click(screen.getByRole("combobox", { name: "分支" }));
    fireEvent.change(screen.getByRole("textbox", { name: "搜索选项" }), { target: { value: "dev" } });
    expect(screen.getAllByRole("option")).toHaveLength(1);
    expect(screen.getByRole("option", { name: "dev" })).toBeVisible();
  });

  it("clearable 清空多选", () => {
    const onValueChange = vi.fn();
    render(
      <Select multiple clearable options={OPTIONS} defaultValue={["main"]} onValueChange={onValueChange} label="分支" />,
    );
    fireEvent.click(screen.getByRole("button", { name: "清除" }));
    expect(onValueChange).toHaveBeenCalledWith([]);
  });

  it("status 写入 data-status", () => {
    const { container } = render(<Select options={OPTIONS} status="error" label="分支" />);
    expect(container.querySelector("[data-status='error']")).not.toBeNull();
  });
});

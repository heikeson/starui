import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "../theme-provider";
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

  it("portal 面板继承最近的材质与暗色作用域", () => {
    render(
      <ThemeProvider surface="sketch" colorScheme="dark">
        <Select popup="portal" options={OPTIONS} label="分支" />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByRole("combobox", { name: "分支" }));

    const panel = screen.getByRole("listbox");
    const host = panel.closest("[data-star-portal-scope]") as HTMLElement;
    const scope = document.querySelector("[data-star-theme-provider]") as HTMLElement;

    expect(host).toHaveAttribute("data-star-surface", "sketch");
    expect(host).toHaveAttribute("data-star-theme", scope.getAttribute("data-star-theme")!);
    expect(host).toHaveClass("dark");
  });

  it("没有 ThemeProvider 时 portal 宿主回退到 html 作用域", () => {
    document.documentElement.dataset.starSurface = "tech";
    try {
      render(<Select popup="portal" options={OPTIONS} label="分支" />);
      fireEvent.click(screen.getByRole("combobox", { name: "分支" }));

      const host = screen
        .getByRole("listbox")
        .closest("[data-star-portal-scope]") as HTMLElement;
      expect(host).toHaveAttribute("data-star-surface", "tech");
    } finally {
      delete document.documentElement.dataset.starSurface;
    }
  });
});

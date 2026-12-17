import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "./select";

const OPTIONS = [
  { value: "a", label: "选项 A" },
  { value: "b", label: "选项 B" },
  { value: "c", label: "选项 C", disabled: true },
];

describe("Select", () => {
  it("展开后点选项回写值", async () => {
    const onValueChange = vi.fn();
    render(<Select options={OPTIONS} onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(screen.getByRole("option", { name: "选项 B" }));

    expect(onValueChange).toHaveBeenCalledWith("b");
  });

  it("键盘方向键移动、Enter 选中", async () => {
    const onValueChange = vi.fn();
    render(<Select options={OPTIONS} onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.keyboard("{ArrowDown}{Enter}");

    expect(onValueChange).toHaveBeenCalled();
  });

  it("禁用项不可选", async () => {
    const onValueChange = vi.fn();
    render(<Select options={OPTIONS} onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(screen.getByRole("option", { name: "选项 C" }));

    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("portal 面板挂到 body 并使用 fixed 定位", async () => {
    render(<Select popup="portal" options={OPTIONS} />);

    await userEvent.click(screen.getByRole("combobox"));
    const panel = screen.getByRole("listbox");
    const host = panel.closest("[data-star-portal-scope]") as HTMLElement;

    expect(host.parentElement).toBe(document.body);
    expect(panel).toHaveAttribute("data-popup", "portal");
    expect(panel.style.position).toBe("fixed");
  });

  it("portalContainer 可指定挂载点，并保持 fixed 定位", async () => {
    const mount = document.createElement("div");
    document.body.appendChild(mount);
    try {
      render(<Select popup="portal" portalContainer={mount} options={OPTIONS} />);
      await userEvent.click(screen.getByRole("combobox"));

      const panel = screen.getByRole("listbox");
      const host = panel.closest("[data-star-portal-scope]") as HTMLElement;
      expect(host.parentElement).toBe(mount);
      expect(panel.style.position).toBe("fixed");
    } finally {
      mount.remove();
    }
  });

  it("默认 inline 面板留在原节点内，不创建 portal 宿主", async () => {
    const { container } = render(<Select options={OPTIONS} />);
    await userEvent.click(screen.getByRole("combobox"));

    const panel = screen.getByRole("listbox");
    expect(panel).toHaveAttribute("data-popup", "inline");
    expect(panel.closest("[data-star-select]")).toBe(
      container.querySelector("[data-star-select]"),
    );
    expect(panel.closest("[data-star-portal-scope]")).toBeNull();
    expect(panel.style.position).not.toBe("fixed");
  });

  it("portal 模式仍能点选并关闭", async () => {
    const onValueChange = vi.fn();
    render(<Select popup="portal" options={OPTIONS} onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(screen.getByRole("option", { name: "选项 B" }));

    expect(onValueChange).toHaveBeenCalledWith("b");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  });

  it("展开后 aria-activedescendant 跟随高亮项", async () => {
    const trigger = render(<Select options={OPTIONS} />).container.querySelector(
      "[role='combobox']",
    ) as HTMLElement;

    await userEvent.click(trigger);
    const listId = trigger.getAttribute("aria-controls") as string;
    // 没有已选值时打开不预高亮任何选项
    expect(trigger).not.toHaveAttribute("aria-activedescendant");

    await userEvent.keyboard("{ArrowDown}");
    expect(trigger).toHaveAttribute("aria-activedescendant", `${listId}-option-0`);

    await userEvent.keyboard("{ArrowDown}");
    const active = trigger.getAttribute("aria-activedescendant");
    expect(active).toBe(`${listId}-option-1`);
    expect(document.getElementById(active as string)).toHaveAttribute("role", "option");
  });

  it("多选 chip 可用键盘删除", async () => {
    const onValueChange = vi.fn();
    render(
      <Select
        multiple
        defaultValue={["a", "b"]}
        options={OPTIONS}
        onValueChange={onValueChange}
      />,
    );

    const chip = screen.getByRole("button", { name: "移除 选项 A" });
    expect(chip).toHaveAttribute("tabindex", "0");

    chip.focus();
    await userEvent.keyboard("{Enter}");

    expect(onValueChange).toHaveBeenCalledWith(["b"]);
  });

  it("根节点与触发器默认撑满容器，className 可覆盖宽度", () => {
    const { container, rerender } = render(<Select options={OPTIONS} label="分支" />);
    const root = container.querySelector("[data-star-select]") as HTMLElement;
    const trigger = screen.getByRole("combobox", { name: "分支" });

    expect(root).toHaveClass("w-full", "min-w-0");
    expect(trigger).toHaveClass("w-full", "min-w-0");
    expect(trigger.className).not.toMatch(/min-w-(40|48|56)/);

    rerender(<Select options={OPTIONS} label="分支" className="w-40" />);
    const sized = container.querySelector("[data-star-select]") as HTMLElement;
    expect(sized).toHaveClass("w-40");
    expect(sized).not.toHaveClass("w-full");
  });

  it("已选文本使用截断槽位，避免长文本撑宽触发器", () => {
    render(
      <Select
        options={[{ value: "long", label: "一个非常非常长的分组名称" }]}
        defaultValue="long"
      />,
    );

    const text = screen.getByText("一个非常非常长的分组名称");
    expect(text).toHaveClass("min-w-0", "truncate");
  });
});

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
});

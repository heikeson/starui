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
});

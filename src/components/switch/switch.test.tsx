import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Switch } from "./switch";

describe("Switch", () => {
  it("非受控模式下点击切换 aria-checked", async () => {
    render(<Switch aria-label="通知" />);
    const control = screen.getByRole("switch", { name: "通知" });

    expect(control).toHaveAttribute("aria-checked", "false");
    await userEvent.click(control);
    expect(control).toHaveAttribute("aria-checked", "true");
  });

  it("受控模式下只回调，不自行改变状态", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="通知" checked={false} onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole("switch", { name: "通知" });

    await userEvent.click(control);

    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(control).toHaveAttribute("aria-checked", "false");
  });

  it("禁用时不可点击", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="通知" disabled onCheckedChange={onCheckedChange} />);

    await userEvent.click(screen.getByRole("switch", { name: "通知" }));

    expect(onCheckedChange).not.toHaveBeenCalled();
  });
});

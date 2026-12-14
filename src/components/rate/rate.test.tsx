import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Rate } from "./rate";

describe("Rate", () => {
  it("点第 4 颗星回调 4", async () => {
    const onValueChange = vi.fn();
    render(<Rate defaultValue={2} onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole("radio", { name: "4 星" }));

    expect(onValueChange).toHaveBeenCalledWith(4);
  });

  it("只读时按钮禁用", () => {
    render(<Rate readOnly defaultValue={3} />);

    expect(screen.getByRole("radio", { name: "5 星" })).toBeDisabled();
    expect(screen.getByRole("radio", { name: "3 星" })).toHaveAttribute("aria-checked", "true");
  });

  it("clearable 再次点击当前分值会清零", async () => {
    const onValueChange = vi.fn();
    render(<Rate defaultValue={3} clearable onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole("radio", { name: "3 星" }));

    expect(onValueChange).toHaveBeenCalledWith(0);
    expect(screen.getByRole("radio", { name: "3 星" })).toHaveAttribute("aria-checked", "false");
  });
});

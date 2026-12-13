import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  it("hitArea 撑开触控命中区", () => {
    const { container } = render(<Checkbox hitArea aria-label="选择" />);
    expect(container.querySelector("[data-star-checkbox]")?.className).toContain("after:-inset-[14px]");
  });

  it("点击切换原生选中态", async () => {
    render(<Checkbox aria-label="同意条款" />);
    const control = screen.getByRole("checkbox", { name: "同意条款" });

    expect(control).not.toBeChecked();
    await userEvent.click(control);
    expect(control).toBeChecked();
  });

  it("indeterminate 同步到原生属性", () => {
    render(<Checkbox aria-label="全选" indeterminate />);

    expect(screen.getByRole("checkbox", { name: "全选" })).toHaveProperty("indeterminate", true);
  });

  it("invalid 时标记 aria-invalid", () => {
    render(<Checkbox aria-label="必填" invalid />);

    expect(screen.getByRole("checkbox", { name: "必填" })).toHaveAttribute("aria-invalid", "true");
  });
});

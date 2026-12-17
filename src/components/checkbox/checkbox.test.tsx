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

  it("className 与 style 只落在根节点，不复制到原生 input", () => {
    const { container } = render(
      <Checkbox aria-label="同意" className="cb-root" style={{ marginLeft: 4 }} />,
    );
    const root = container.querySelector("[data-star-checkbox]") as HTMLElement;
    const input = screen.getByRole("checkbox", { name: "同意" });

    expect(root).toHaveClass("cb-root");
    expect(root).toHaveStyle({ marginLeft: "4px" });
    expect(input).not.toHaveClass("cb-root");
    expect(input.style.marginLeft).toBe("");
  });

  it("带说明时 className 与 style 只落在 label 根节点", () => {
    const { container } = render(
      <Checkbox
        aria-label="同意"
        description="说明文字"
        className="cb-root"
        style={{ marginTop: 6 }}
      />,
    );
    const root = container.querySelector("label[data-star-checkbox]") as HTMLElement;
    const input = screen.getByRole("checkbox", { name: "同意" });

    expect(root).toHaveClass("cb-root");
    expect(root).toHaveStyle({ marginTop: "6px" });
    expect(input).not.toHaveClass("cb-root");
    expect(input.style.marginTop).toBe("");
  });
});

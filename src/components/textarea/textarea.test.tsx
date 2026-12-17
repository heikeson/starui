import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("默认尺寸与状态", () => {
    render(<Textarea aria-label="备注" />);
    const field = screen.getByRole("textbox", { name: "备注" });
    expect(field).toHaveAttribute("data-status", "default");
    expect(field).toHaveClass("min-h-24");
  });

  it("invalid 等价 error", () => {
    render(<Textarea aria-label="备注" invalid />);
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("success 状态使用成功色", () => {
    render(<Textarea aria-label="备注" status="success" />);
    expect(screen.getByRole("textbox")).toHaveClass("border-[var(--star-success)]");
  });

  it("resize=none 禁用缩放", () => {
    render(<Textarea aria-label="备注" resize="none" />);
    expect(screen.getByRole("textbox")).toHaveClass("resize-none");
  });

  it("resize=both 双向缩放", () => {
    render(<Textarea aria-label="备注" resize="both" />);
    expect(screen.getByRole("textbox")).toHaveClass("resize");
  });

  it("autoResize 按 scrollHeight 撑高", () => {
    render(<Textarea aria-label="备注" autoResize defaultValue="abc" />);
    const field = screen.getByRole("textbox") as HTMLTextAreaElement;
    Object.defineProperty(field, "scrollHeight", { configurable: true, value: 120 });
    fireEvent.change(field, { target: { value: "abcd" } });
    expect(field.style.height).toBe("120px");
  });

  it("showCount 显示字数", () => {
    render(<Textarea aria-label="备注" value="hello" showCount maxLength={20} readOnly />);
    expect(screen.getByText("5 / 20")).toBeVisible();
  });

  it("onChange 透传", () => {
    const onChange = vi.fn();
    render(<Textarea aria-label="备注" onChange={onChange} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "x" } });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("radius 槽位写行内圆角", () => {
    render(<Textarea aria-label="圆角" radius="lg" />);
    expect(screen.getByLabelText("圆角")).toHaveStyle({
      borderRadius: "var(--star-radius-lg)",
    });
  });

  it("showCount 时 className 与 style 落在根节点", () => {
    const { container } = render(
      <Textarea
        aria-label="备注"
        showCount
        className="ta-root"
        style={{ maxWidth: 320 }}
      />,
    );
    const root = container.querySelector("[data-star-textarea]") as HTMLElement;
    const field = screen.getByRole("textbox", { name: "备注" });

    expect(root).toHaveClass("ta-root");
    expect(root).toHaveStyle({ maxWidth: "320px" });
    expect(field).not.toHaveClass("ta-root");
    expect(field.style.maxWidth).toBe("");
  });
});

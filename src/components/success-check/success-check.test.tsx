import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SuccessCheck } from "./success-check";

describe("SuccessCheck", () => {
  it("默认带成功语义与描边路径", () => {
    const { container } = render(<SuccessCheck />);

    expect(screen.getByRole("img", { name: "操作成功" })).toBeInTheDocument();
    expect(container.querySelector("[data-star-check-mark]")).not.toBeNull();
  });

  it("支持失败语气与自定义文案", () => {
    const { container } = render(<SuccessCheck tone="danger" label="操作失败" animated={false} />);
    const root = container.querySelector("[data-star-success-check]");

    expect(screen.getByRole("img", { name: "操作失败" })).toBeInTheDocument();
    expect(root).toHaveAttribute("data-tone", "danger");
    expect(root).toHaveAttribute("data-animated", "false");
  });

  it("warning 形态使用警告语气并显示自定义标签", () => {
    const { container } = render(
      <SuccessCheck variant="warning" label="请检查" showLabel animated={false} />,
    );
    const root = container.querySelector("[data-star-success-check]");

    expect(screen.getByRole("img", { name: "请检查" })).toBeInTheDocument();
    expect(screen.getByText("请检查")).toBeVisible();
    expect(root).toHaveAttribute("data-tone", "warning");
    expect(root).toHaveAttribute("data-variant", "warning");
  });
});

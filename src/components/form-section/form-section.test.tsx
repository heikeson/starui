import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FormSection } from "./form-section";

describe("FormSection", () => {
  it("渲染标题、说明、操作区与内容", () => {
    const { container } = render(
      <FormSection
        title="基础信息"
        description="用于归档与展示"
        extra={<button type="button">重置</button>}
      >
        <label>
          标题
          <input />
        </label>
      </FormSection>,
    );

    expect(screen.getByRole("heading", { name: "基础信息" })).toBeInTheDocument();
    expect(screen.getByText("用于归档与展示")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "重置" })).toBeInTheDocument();
    expect(container.querySelector("[data-star-form-section]")).toBeTruthy();
    expect(container.querySelector("[data-star-form-section-body]")).toBeTruthy();
  });

  it("card 外观输出对应状态", () => {
    const { container } = render(
      <FormSection title="发布设置" variant="card">
        内容
      </FormSection>,
    );

    expect(container.querySelector("[data-star-form-section]")).toHaveAttribute(
      "data-variant",
      "card",
    );
  });

  it("默认 plain 外观并渲染标题", () => {
    const { container } = render(<FormSection title="安全设置">内容</FormSection>);

    expect(container.querySelector("[data-star-form-section]")).toHaveAttribute(
      "data-variant",
      "plain",
    );
    expect(screen.getByRole("heading", { name: "安全设置" })).toBeInTheDocument();
  });
});

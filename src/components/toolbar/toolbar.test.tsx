import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Toolbar } from "./toolbar";

describe("Toolbar", () => {
  it("提供 toolbar 语义与方向", () => {
    render(
      <Toolbar label="表格操作" orientation="vertical" variant="surface">
        <button type="button">新增</button>
      </Toolbar>,
    );

    const toolbar = screen.getByRole("toolbar", { name: "表格操作" });
    expect(toolbar).toHaveAttribute("aria-orientation", "vertical");
    expect(toolbar).toHaveAttribute("data-variant", "surface");
    expect(toolbar).toHaveAttribute("data-star-scroll");
  });

  it("wrap 时不启用滚动容器", () => {
    const { rerender } = render(<Toolbar wrap label="换行工具栏" />);
    expect(screen.getByRole("toolbar")).not.toHaveAttribute("data-star-scroll");
    expect(screen.getByRole("toolbar")).toHaveClass("flex-wrap");

    rerender(<Toolbar scrollable={false} label="静态工具栏" />);
    expect(screen.getByRole("toolbar")).not.toHaveAttribute("data-star-scroll");
  });

  it("尺寸与吸顶样式可组合", () => {
    render(<Toolbar size="lg" sticky className="custom-toolbar" label="大工具栏" />);
    const toolbar = screen.getByRole("toolbar");
    expect(toolbar).toHaveAttribute("data-size", "lg");
    expect(toolbar).toHaveClass("sticky");
    expect(toolbar).toHaveClass("custom-toolbar");
  });
});

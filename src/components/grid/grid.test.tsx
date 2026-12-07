import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Grid } from "./grid";

describe("Grid", () => {
  it("固定列数生成 repeat 轨道，并限制在 1–12", () => {
    const { container, rerender } = render(<Grid columns={3}>x</Grid>);
    expect((container.firstElementChild as HTMLElement).style.gridTemplateColumns).toBe(
      "repeat(3,minmax(0,1fr))",
    );

    rerender(<Grid columns={20}>x</Grid>);
    expect(container.firstElementChild).toHaveAttribute("data-columns", "12");
  });

  it("minColumnWidth 优先使用 auto-fit", () => {
    const { container } = render(<Grid minColumnWidth="14rem">x</Grid>);
    expect((container.firstElementChild as HTMLElement).style.gridTemplateColumns).toBe(
      "repeat(auto-fit,minmax(min(14rem,100%),1fr))",
    );
  });

  it("支持语义元素与密集回填", () => {
    const { container } = render(
      <Grid as="section" dense align="center" gap="12px">
        <span>x</span>
      </Grid>,
    );
    const grid = container.firstElementChild as HTMLElement;
    expect(grid.tagName).toBe("SECTION");
    expect(grid).toHaveAttribute("data-dense", "true");
    expect(grid).toHaveClass("items-center");
    expect(grid.style.gap).toBe("12px");
  });
});

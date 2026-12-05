import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Title } from "./title";

describe("Title", () => {
  it("渲染小字、主标题与说明", () => {
    render(<Title eyebrow="组件库" title="按钮" description="所有主操作都用它。" />);

    expect(screen.getByText("组件库")).toBeVisible();
    expect(screen.getByRole("heading", { name: "按钮", level: 2 })).toBeVisible();
    expect(screen.getByText("所有主操作都用它。")).toBeVisible();
  });

  it("as 可切换标题层级", () => {
    render(<Title as="h1" title="页面标题" />);

    expect(screen.getByRole("heading", { name: "页面标题", level: 1 })).toBeVisible();
  });
});

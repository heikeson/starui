import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Separator } from "./separator";

describe("Separator", () => {
  it("水平分隔线带 aria-orientation", () => {
    render(<Separator />);
    expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "horizontal");
  });

  it("垂直分隔线撑满高度", () => {
    render(<Separator orientation="vertical" />);
    expect(screen.getByRole("separator")).toHaveClass("h-full");
  });

  it("dashed 使用虚线", () => {
    render(<Separator variant="dashed" />);
    expect(screen.getByRole("separator")).toHaveClass("border-dashed");
  });

  it("size=md 使用 1px 线", () => {
    render(<Separator size="md" />);
    expect(screen.getByRole("separator")).toHaveClass("border");
  });

  it("label 渲染中央文案", () => {
    render(<Separator label="或" />);
    expect(screen.getByText("或")).toBeVisible();
    expect(screen.getByRole("separator")).toHaveClass("flex");
  });

  it("children 作为 label 兜底", () => {
    render(<Separator>继续</Separator>);
    expect(screen.getByText("继续")).toBeVisible();
  });

  it("透传 className", () => {
    render(<Separator className="custom-sep" />);
    expect(screen.getByRole("separator")).toHaveClass("custom-sep");
  });
});

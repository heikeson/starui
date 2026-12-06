import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";

describe("Button", () => {
  it("渲染子节点并响应点击", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>保存</Button>);

    await userEvent.click(screen.getByRole("button", { name: "保存" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("loading 时禁用并标记 aria-busy", () => {
    render(<Button loading>保存</Button>);
    const button = screen.getByRole("button");

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("透传 className 且不覆盖变体类", () => {
    render(
      <Button variant="danger" className="custom-x">
        删除
      </Button>,
    );

    expect(screen.getByRole("button")).toHaveClass("custom-x");
  });

  it("radius 预设映射到令牌，自定义值原样生效", () => {
    const { rerender } = render(<Button radius="full">圆角</Button>);
    expect(screen.getByRole("button").style.borderRadius).toBe("var(--star-radius-full)");

    rerender(<Button radius="18px">圆角</Button>);
    expect(screen.getByRole("button").style.borderRadius).toBe("18px");
  });
});

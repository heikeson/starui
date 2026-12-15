import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";

describe("Button", () => {
  it("size 传数字时按 px 写行内高度", () => {
    render(<Button size={44}>保存</Button>);
    const button = screen.getByRole("button", { name: "保存" });
    expect(button).toHaveStyle({ height: "44px" });
    expect(button).toHaveAttribute("data-size", "44");
  });

  it("width 固定且 height=auto 时高度交给内容", () => {
    render(
      <Button width={200} height="auto">
        保存
      </Button>,
    );
    const button = screen.getByRole("button", { name: "保存" });
    expect(button).toHaveStyle({ width: "200px", height: "auto" });
    expect(button).toHaveClass("h-auto");
  });

  it("宽度为 auto 时忽略 height=auto，保留档位高度", () => {
    render(
      <Button width="auto" height="auto">
        保存
      </Button>,
    );
    const button = screen.getByRole("button", { name: "保存" });
    expect(button).not.toHaveClass("h-auto");
    expect(button).not.toHaveStyle({ height: "auto" });
  });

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

  it("旧 variant 映射到材质包可识别的 data-type", () => {
    const { rerender } = render(<Button variant="ghost">幽灵</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("data-type", "text");

    rerender(<Button variant="outline">描边</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("data-type", "default");

    rerender(<Button variant="danger">危险</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("data-type", "danger");
    expect(screen.getByRole("button")).toHaveAttribute("data-danger", "false");

    rerender(
      <Button variant="ghost" type="link">
        链接
      </Button>,
    );
    expect(screen.getByRole("button")).toHaveAttribute("data-type", "link");
  });
});

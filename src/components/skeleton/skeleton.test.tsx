import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Skeleton } from "./skeleton";

describe("Skeleton", () => {
  it("默认 rounded 形态", () => {
    const { container } = render(<Skeleton />);
    expect(container.firstElementChild).toHaveAttribute("data-variant", "rounded");
  });

  it("text 形态使用小圆角", () => {
    const { container } = render(<Skeleton variant="text" />);
    expect(container.firstElementChild).toHaveClass(
      "rounded-[var(--star-radius-xs)]",
    );
  });

  it("circular 默认正方形", () => {
    const { container } = render(<Skeleton variant="circular" />);
    expect(container.firstElementChild).toHaveClass("size-10");
  });

  it("兼容 shape 命名", () => {
    const { container } = render(<Skeleton shape="circle" />);
    expect(container.firstElementChild).toHaveAttribute("data-variant", "circular");
  });

  it("count 渲染多个占位", () => {
    const { container } = render(<Skeleton count={3} />);
    expect(container.querySelectorAll("[data-star-skeleton]")).toHaveLength(3);
  });

  it("width / height 覆盖", () => {
    const { container } = render(<Skeleton width={120} height="2rem" />);
    const node = container.firstElementChild as HTMLElement;
    expect(node.style.width).toBe("120px");
    expect(node.style.height).toBe("2rem");
  });

  it("animated=false 写入 data 标记", () => {
    const { container } = render(<Skeleton animated={false} />);
    expect(container.firstElementChild).toHaveAttribute("data-animated", "false");
  });

  it("对无障碍树隐藏", () => {
    const { container } = render(<Skeleton />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });
});

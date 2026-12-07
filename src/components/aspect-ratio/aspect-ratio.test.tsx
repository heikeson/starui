import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { AspectRatio } from "./aspect-ratio";

describe("AspectRatio", () => {
  it("数字比例原样写入 aspect-ratio", () => {
    const { container } = render(<AspectRatio ratio={16 / 9}>x</AspectRatio>);
    expect((container.firstElementChild as HTMLElement).style.aspectRatio).toBe(
      "1.7777777777777777",
    );
  });

  it("字符串比例与高度约束生效", () => {
    const { container } = render(
      <AspectRatio ratio="4 / 3" maxHeight="18rem" minHeight="8rem">
        x
      </AspectRatio>,
    );
    const box = container.firstElementChild as HTMLElement;
    expect(box.style.aspectRatio).toBe("4 / 3");
    expect(box.style.maxHeight).toBe("18rem");
    expect(box.style.minHeight).toBe("8rem");
  });

  it("radius 映射令牌，clip=false 不裁切", () => {
    const { container, rerender } = render(<AspectRatio radius="lg">x</AspectRatio>);
    const box = container.firstElementChild as HTMLElement;
    expect(box.style.borderRadius).toBe("var(--star-radius-lg)");
    expect(box).toHaveAttribute("data-clip", "true");

    rerender(<AspectRatio radius="18px" clip={false}>x</AspectRatio>);
    expect(box.style.borderRadius).toBe("18px");
    expect(box).toHaveAttribute("data-clip", "false");
  });
});

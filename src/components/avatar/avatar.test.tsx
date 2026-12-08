import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Avatar, AvatarGroup } from "./avatar";

describe("Avatar", () => {
  it("预设尺寸写成 32 / 40 / 48 的宽高", () => {
    const { rerender } = render(<Avatar size="small" alt="小" />);
    const root = () => document.querySelector<HTMLElement>("[data-star-avatar]")!;

    expect(root().style.width).toBe("32px");
    expect(root().style.fontSize).toBe("14px");

    rerender(<Avatar size="large" alt="大" />);
    expect(root().style.width).toBe("48px");
    expect(root().style.fontSize).toBe("20px");
  });

  it("数字尺寸按 0.4 比例算字号，下限 12", () => {
    render(<Avatar size={64} alt="自定义" />);
    const root = document.querySelector<HTMLElement>("[data-star-avatar]")!;

    expect(root.style.width).toBe("64px");
    expect(root.style.fontSize).toBe("26px");

    render(<Avatar size={20} alt="很小" />);
    const small = document.querySelectorAll<HTMLElement>("[data-star-avatar]")[1];
    expect(small.style.fontSize).toBe("12px");
  });

  it("图片失败后回退到文字", () => {
    const { container } = render(<Avatar src="/x.png" alt="张三" />);
    const img = container.querySelector("img") as HTMLImageElement;
    fireEvent.load(img);
    fireEvent.error(img);

    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("张")).toBeVisible();
  });

  it("onError 返回 false 时不回退", () => {
    const { container } = render(<Avatar src="/x.png" alt="张三" onError={() => false} />);
    fireEvent.error(container.querySelector("img") as HTMLImageElement);

    expect(container.querySelector("img")).not.toBeNull();
  });

  it("方形头像用 8px 圆角", () => {
    render(<Avatar alt="李四" shape="square" />);

    expect(document.querySelector("[data-star-avatar]")).toHaveClass(
      "rounded-[var(--star-radius-sm)]",
    );
  });

  it("状态点挂在裁切层之外，不会被头像圆角裁掉", () => {
    render(<Avatar size="large" status="online" alt="在线" />);
    const status = document.querySelector("[data-star-avatar-status]");

    expect(status?.parentElement).toHaveAttribute("data-star-avatar");
    expect(document.querySelector("[data-star-avatar-media]")).toHaveClass("overflow-hidden");
  });
});

describe("AvatarGroup", () => {
  it("超过 maxCount 折叠为 +N，并下发布局尺寸", () => {
    render(
      <AvatarGroup maxCount={2} size="small">
        <Avatar alt="A" />
        <Avatar alt="B" />
        <Avatar alt="C" />
      </AvatarGroup>,
    );

    expect(screen.getByText("+1")).toBeVisible();
    // 子元素未显式指定 size，接收组下发的 small
    const first = document.querySelectorAll<HTMLElement>("[data-star-avatar]")[0];
    expect(first.style.width).toBe("32px");
    expect(screen.getByText("+1").style.width).toBe("32px");
  });

  it("子元素显式 size 优先于组", () => {
    render(
      <AvatarGroup size="small">
        <Avatar alt="A" size="large" />
      </AvatarGroup>,
    );

    const first = document.querySelector<HTMLElement>("[data-star-avatar]")!;
    expect(first.style.width).toBe("48px");
  });

  it("支持 Avatar.Group 写法", () => {
    render(
      <Avatar.Group maxCount={1}>
        <Avatar alt="A" />
        <Avatar alt="B" />
      </Avatar.Group>,
    );

    expect(screen.getByText("+1")).toBeVisible();
  });
});

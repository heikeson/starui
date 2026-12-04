import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Marquee } from "./marquee";

describe("Marquee", () => {
  it("默认复制两份内容并标记为跑马灯", () => {
    const { container } = render(
      <Marquee>
        <span>公告</span>
      </Marquee>,
    );

    expect(container.querySelectorAll("[data-star-marquee-copy]")).toHaveLength(2);
    expect(screen.getAllByText("公告")).toHaveLength(2);
  });

  it("按 repeat 复制更多副本", () => {
    const { container } = render(
      <Marquee repeat={4}>
        <span>公告</span>
      </Marquee>,
    );

    expect(container.querySelectorAll("[data-star-marquee-copy]")).toHaveLength(4);
  });

  it("animated 为 false 时写出关闭标记，并支持反向与纵向", () => {
    const { container } = render(
      <Marquee animated={false} reverse vertical>
        <span>公告</span>
      </Marquee>,
    );
    const root = container.querySelector("[data-star-marquee]");

    expect(root).toHaveAttribute("data-animated", "false");
    expect(root).toHaveAttribute("data-reverse", "true");
    expect(root).toHaveAttribute("data-vertical", "true");
  });
});

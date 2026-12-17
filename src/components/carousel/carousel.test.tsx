import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Carousel } from "./carousel";

const slides = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('[aria-roledescription="slide"]'));

describe("Carousel", () => {
  it("渲染每一页并标出当前页", () => {
    const { container } = render(
      <Carousel>
        <div>第一页</div>
        <div>第二页</div>
      </Carousel>,
    );
    const items = slides(container);

    expect(screen.getByText("第一页")).toBeVisible();
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveAttribute("aria-hidden", "false");
    expect(items[1]).toHaveAttribute("aria-hidden", "true");
  });

  it("点圆点切到指定页", async () => {
    const { container } = render(
      <Carousel>
        <div>第一页</div>
        <div>第二页</div>
      </Carousel>,
    );

    await userEvent.click(screen.getByRole("button", { name: "第 2 张" }));

    expect(slides(container)[1]).toHaveAttribute("aria-hidden", "false");
  });

  it("纵向轮播的轨道与每页都撑满容器高度", () => {
    const { container } = render(
      <Carousel orientation="vertical" className="h-40">
        <div>第一页</div>
        <div>第二页</div>
      </Carousel>,
    );

    expect(container.querySelector("[data-star-carousel-track]")).toHaveClass("h-full");
    expect(slides(container)[0]).toHaveClass("h-full");
    expect(slides(container)[1]).toHaveClass("h-full");
  });

  it("非活动页带 inert，里面的链接不会被 Tab 到", () => {
    const { container } = render(
      <Carousel>
        <a href="#a">第一页链接</a>
        <a href="#b">第二页链接</a>
      </Carousel>,
    );
    const all = slides(container);

    expect(all[0]).not.toHaveAttribute("inert");
    expect(all[1]).toHaveAttribute("inert");
  });

  it("拖拽超过阈值翻页", () => {
    const { container } = render(
      <Carousel draggable>
        <div>第一页</div>
        <div>第二页</div>
      </Carousel>,
    );
    const root = screen.getByRole("region", { name: "轮播" });

    fireEvent(root, new MouseEvent("pointerdown", { bubbles: true, clientX: 200, clientY: 20 }));
    fireEvent(root, new MouseEvent("pointermove", { bubbles: true, clientX: 160, clientY: 20 }));
    fireEvent(root, new MouseEvent("pointerup", { bubbles: true, clientX: 130, clientY: 20 }));

    expect(slides(container)[1]).toHaveAttribute("aria-hidden", "false");
  });
});

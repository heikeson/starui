import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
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
});

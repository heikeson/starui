import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Lens } from "./lens";

describe("Lens", () => {
  it("指针移动激活镜片，离开后关闭", () => {
    render(
      <Lens ariaLabel="预览放大">
        <div>内容</div>
      </Lens>,
    );
    const area = screen.getByRole("group", { name: "预览放大" });

    expect(area).toHaveAttribute("data-active", "false");
    fireEvent.pointerMove(area, { clientX: 30, clientY: 24 });
    expect(area).toHaveAttribute("data-active", "true");
    expect(area.querySelector("[data-star-lens-zoom]")).toHaveStyle({
      opacity: "1",
    });

    fireEvent.pointerLeave(area);
    expect(area).toHaveAttribute("data-active", "false");
  });

  it("键盘方向键移动焦点，Esc 关闭", () => {
    render(
      <Lens ariaLabel="键盘放大" lensSize={100}>
        <div>内容</div>
      </Lens>,
    );
    const area = screen.getByRole("group", { name: "键盘放大" });
    area.focus();

    fireEvent.keyDown(area, { key: "ArrowRight" });
    expect(area).toHaveAttribute("data-active", "true");
    expect(area.querySelector("[data-star-lens-ring]")).toHaveStyle({ opacity: "1" });

    fireEvent.keyDown(area, { key: "Escape" });
    expect(area).toHaveAttribute("data-active", "false");
  });

  it("静态镜片始终显示，disabled 时不交互", () => {
    const { rerender } = render(
      <Lens ariaLabel="固定放大" isStatic position={{ x: 40, y: 40 }}>
        <div>内容</div>
      </Lens>,
    );
    expect(screen.getByRole("group", { name: "固定放大" })).toHaveAttribute(
      "data-active",
      "true",
    );

    rerender(
      <Lens ariaLabel="固定放大" isStatic disabled>
        <div>内容</div>
      </Lens>,
    );
    expect(screen.getByRole("group", { name: "固定放大" })).toHaveAttribute(
      "data-active",
      "false",
    );
  });

});

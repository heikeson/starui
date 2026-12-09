import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { PageTransition } from "./page-transition";

describe("PageTransition", () => {
  it("渲染当前页内容", () => {
    render(<PageTransition pageKey="a">页面 A</PageTransition>);
    expect(screen.getByText("页面 A")).toBeInTheDocument();
  });

  it("首帧只有一个内容节点", () => {
    const { container } = render(<PageTransition pageKey="a">页面 A</PageTransition>);
    expect(container.querySelectorAll("[data-star-page-transition-current]")).toHaveLength(1);
  });

  it("换页后新内容立即可见", () => {
    const { rerender } = render(<PageTransition pageKey="a">页面 A</PageTransition>);
    rerender(<PageTransition pageKey="b">页面 B</PageTransition>);
    expect(screen.getByText("页面 B")).toBeInTheDocument();
  });

  it("同一 pageKey 的内容更新不产生第二个节点", () => {
    const { container, rerender } = render(<PageTransition pageKey="a">旧内容</PageTransition>);
    rerender(<PageTransition pageKey="a">新内容</PageTransition>);
    expect(container.querySelectorAll("[data-star-page-transition-current]")).toHaveLength(1);
    expect(screen.getByText("新内容")).toBeInTheDocument();
  });

  it("前进到未访问页时方向为 forward", () => {
    const { container, rerender } = render(<PageTransition pageKey="a">A</PageTransition>);
    rerender(<PageTransition pageKey="b">B</PageTransition>);
    expect(container.querySelector("[data-star-page-transition]")).toHaveAttribute(
      "data-direction",
      "forward",
    );
  });

  it("回到访问过的页时自动判定为 back", () => {
    const { container, rerender } = render(<PageTransition pageKey="a">A</PageTransition>);
    rerender(<PageTransition pageKey="b">B</PageTransition>);
    // a 在历史栈里，回退应被识别
    rerender(<PageTransition pageKey="a">A</PageTransition>);
    expect(container.querySelector("[data-star-page-transition]")).toHaveAttribute(
      "data-direction",
      "back",
    );
  });

  it("显式 direction 覆盖自动推断", () => {
    const { container, rerender } = render(
      <PageTransition pageKey="a" direction="up">
        A
      </PageTransition>,
    );
    rerender(
      <PageTransition pageKey="b" direction="up">
        B
      </PageTransition>,
    );
    expect(container.querySelector("[data-star-page-transition]")).toHaveAttribute(
      "data-direction",
      "up",
    );
  });

  it("切换中标记 data-switching", () => {
    const { container, rerender } = render(<PageTransition pageKey="a">A</PageTransition>);
    rerender(<PageTransition pageKey="b">B</PageTransition>);
    expect(container.querySelector("[data-star-page-transition]")).toHaveAttribute(
      "data-switching",
      "true",
    );
  });

  it("退场结束后回调 onExited，进场即回调 onEntered", async () => {
    const onEntered = vi.fn();
    const onExited = vi.fn();
    const { rerender } = render(
      <PageTransition pageKey="a" duration={10} onEntered={onEntered} onExited={onExited}>
        A
      </PageTransition>,
    );
    onEntered.mockClear();

    rerender(
      <PageTransition pageKey="b" duration={10} onEntered={onEntered} onExited={onExited}>
        B
      </PageTransition>,
    );
    expect(onEntered).toHaveBeenCalledWith("b");

    await waitFor(() => {
      expect(onExited).toHaveBeenCalledWith("a");
    });
  });

  it("四种形态都能正常渲染", () => {
    for (const variant of ["fade", "slide", "scale", "reveal"] as const) {
      const { unmount } = render(
        <PageTransition pageKey={`${variant}-a`} variant={variant}>
          {variant}
        </PageTransition>,
      );
      expect(screen.getByText(variant)).toBeInTheDocument();
      unmount();
    }
  });

  it("animated=false 时也能正常换页", async () => {
    const { container, rerender } = render(
      <PageTransition pageKey="a" animated={false}>
        页面 A
      </PageTransition>,
    );
    rerender(
      <PageTransition pageKey="b" animated={false}>
        页面 B
      </PageTransition>,
    );
    expect(screen.getByText("页面 B")).toBeInTheDocument();
    await waitFor(() => {
      expect(container.querySelectorAll("[data-star-page-transition-current]")).toHaveLength(1);
    });
  });

  it("带 data-star-motion 钩子", () => {
    const { container } = render(<PageTransition pageKey="a">A</PageTransition>);
    expect(container.querySelector("[data-star-page-transition-current]")).toHaveAttribute(
      "data-star-motion",
    );
  });

  // 钩子是样式包与使用方的契约，改名或丢失都算破坏性变更
  it("输出样式包依赖的钩子与状态属性", () => {
    const { container } = render(
      <PageTransition pageKey="a" variant="slide" direction="up">
        A
      </PageTransition>,
    );
    const root = container.querySelector("[data-star-page-transition]");
    expect(root).not.toBeNull();
    expect(root).toHaveAttribute("data-variant", "slide");
    expect(root).toHaveAttribute("data-direction", "up");
    expect(root).toHaveAttribute("data-animated", "true");
    expect(root).toHaveAttribute("data-back", "false");
    expect(root).toHaveAttribute("data-switching");
    expect(container.querySelector("[data-star-page-transition-current]")).not.toBeNull();
  });

  it("回到访问过的页时标记为后退", async () => {
    const { container, rerender } = render(<PageTransition pageKey="a">A</PageTransition>);
    rerender(<PageTransition pageKey="b">B</PageTransition>);
    await waitFor(() => {
      expect(container.querySelector("[data-star-page-transition-current]")).not.toBeNull();
    });
    rerender(<PageTransition pageKey="a">A</PageTransition>);
    await waitFor(() => {
      expect(container.querySelector("[data-star-page-transition]")).toHaveAttribute(
        "data-back",
        "true",
      );
    });
  });

  it("animated=false 写进 data-animated", () => {
    const { container } = render(
      <PageTransition pageKey="a" animated={false}>
        A
      </PageTransition>,
    );
    expect(container.querySelector("[data-star-page-transition]")).toHaveAttribute(
      "data-animated",
      "false",
    );
  });
});

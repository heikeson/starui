import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { SwapTransition } from "./swap-transition";

describe("SwapTransition", () => {
  it("渲染当前内容", () => {
    render(<SwapTransition value="on">开</SwapTransition>);
    expect(screen.getByText("开")).toBeInTheDocument();
  });

  it("首帧只有一个内容节点", () => {
    const { container } = render(<SwapTransition value="on">开</SwapTransition>);
    expect(container.querySelectorAll("[data-star-swap-transition-current]")).toHaveLength(1);
  });

  it("切换后新内容在旧内容退场完成后挂载", async () => {
    const { rerender } = render(<SwapTransition value="on" duration={20}>开</SwapTransition>);
    rerender(<SwapTransition value="off" duration={20}>关</SwapTransition>);
    // mode="wait"：新内容要等旧内容走完才进，避免两段文字叠成重影
    await waitFor(() => {
      expect(screen.getByText("关")).toBeInTheDocument();
    });
  });

  it("同一 value 的内容更新不产生第二个节点", () => {
    const { container, rerender } = render(<SwapTransition value="a">旧内容</SwapTransition>);
    rerender(<SwapTransition value="a">新内容</SwapTransition>);
    expect(container.querySelectorAll("[data-star-swap-transition-current]")).toHaveLength(1);
    expect(screen.getByText("新内容")).toBeInTheDocument();
  });

  it("animated=false 时直接换内容", async () => {
    const { container, rerender } = render(
      <SwapTransition value="on" animated={false}>
        开
      </SwapTransition>,
    );
    rerender(
      <SwapTransition value="off" animated={false}>
        关
      </SwapTransition>,
    );
    expect(screen.getByText("关")).toBeInTheDocument();
    await waitFor(() => {
      expect(container.querySelectorAll("[data-star-swap-transition-current]")).toHaveLength(1);
    });
  });

  it("五种形态都能正常渲染", () => {
    for (const variant of ["fade", "blur", "scale", "flip", "slide"] as const) {
      const { unmount } = render(
        <SwapTransition value={`${variant}-a`} variant={variant}>
          {variant}
        </SwapTransition>,
      );
      expect(screen.getByText(variant)).toBeInTheDocument();
      unmount();
    }
  });

  it("形态写在容器属性上", () => {
    const { container } = render(
      <SwapTransition value="on" variant="flip">
        开
      </SwapTransition>,
    );
    expect(container.querySelector("[data-star-swap-transition]")).toHaveAttribute(
      "data-variant",
      "flip",
    );
  });

  it("带 data-star-motion 钩子", () => {
    const { container } = render(<SwapTransition value="on">开</SwapTransition>);
    expect(container.querySelector("[data-star-swap-transition-current]")).toHaveAttribute(
      "data-star-motion",
    );
  });

  it("flip 形态给容器加透视", () => {
    const { container } = render(
      <SwapTransition value="on" variant="flip">
        开
      </SwapTransition>,
    );
    const root = container.querySelector<HTMLElement>("[data-star-swap-transition]");
    expect(root?.style.perspective).toBe("600px");
  });

  it("高度不再由属性控制，默认就做高度过渡", () => {
    const { container } = render(<SwapTransition value="on">开</SwapTransition>);
    // autoHeight 已移除，容器始终具备锁定能力
    const root = container.querySelector("[data-star-swap-transition]");
    expect(root).toHaveAttribute("data-locked-height");
  });

  // 钩子是样式包与使用方的契约，改名或丢失都算破坏性变更
  it("输出样式包依赖的钩子与状态属性", () => {
    const { container } = render(
      <SwapTransition value="on" variant="blur">
        开
      </SwapTransition>,
    );
    const root = container.querySelector("[data-star-swap-transition]");
    expect(root).not.toBeNull();
    expect(root).toHaveAttribute("data-variant", "blur");
    expect(root).toHaveAttribute("data-animated", "true");
    expect(container.querySelector("[data-star-swap-transition-current]")).toHaveAttribute(
      "data-star-motion",
    );
  });

  it("animated=false 写进 data-animated", () => {
    const { container } = render(
      <SwapTransition value="on" animated={false}>
        开
      </SwapTransition>,
    );
    expect(container.querySelector("[data-star-swap-transition]")).toHaveAttribute(
      "data-animated",
      "false",
    );
  });
});

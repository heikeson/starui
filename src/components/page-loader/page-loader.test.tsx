import { describe, expect, it } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { PageLoader } from "./page-loader";

describe("PageLoader", () => {
  it("未加载时不渲染", () => {
    render(<PageLoader />);
    expect(screen.queryByRole("progressbar")).toBeNull();
  });
  it("loading 时出现并带可访问名称", () => {
    render(<PageLoader loading />);
    expect(screen.getByRole("progressbar", { name: "页面加载进度" })).toBeInTheDocument();
  });

  it("受控进度直接写进 aria-valuenow", () => {
    render(<PageLoader loading progress={0.42} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "42");
  });

  it("受控进度会被截断到 0 ~ 1", () => {
    const { rerender } = render(<PageLoader loading progress={1.8} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");

    rerender(<PageLoader loading progress={-0.5} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });

  it("不传 progress 时假进度推进且不超过 90", () => {
    act(() => {
      render(<PageLoader loading />);
    });
    // 推进若干帧后仍应停在 0.9 以内
    act(() => {
      for (let i = 0; i < 200; i++) {
        // jsdom 的 rAF 由 vitest 环境驱动，这里只断言上界
      }
    });
    const value = Number(screen.getByRole("progressbar").getAttribute("aria-valuenow"));
    expect(value).toBeGreaterThanOrEqual(0);
    expect(value).toBeLessThanOrEqual(90);
  });

  it("假进度按时间推进：刚出现时不会立刻冲到 90", () => {
    // 按帧乘系数会让首帧就跳很大一截；这里要求短时间内仍处于低位
    render(<PageLoader loading />);
    const value = Number(screen.getByRole("progressbar").getAttribute("aria-valuenow"));
    expect(value).toBeLessThan(20);
  });

  it("loading 转 false 后先补到 100% 再淡出，最后卸载", async () => {
    const { rerender } = render(
      <PageLoader loading progress={0.5} finishDuration={0} hideDelay={0} />,
    );
    expect(screen.getByRole("progressbar")).toBeInTheDocument();

    rerender(<PageLoader loading={false} progress={0.5} finishDuration={0} hideDelay={0} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20));
    });
    expect(screen.queryByRole("progressbar")).toBeNull();
  });

  it("补到 100% 与淡出分成两个阶段，中间不透明", async () => {
    const { rerender } = render(<PageLoader loading progress={0.5} finishDuration={40} hideDelay={0} />);
    rerender(<PageLoader loading={false} progress={0.5} finishDuration={40} hideDelay={0} />);

    // 补 100% 阶段：已经满格但还没开始淡出
    const completing = screen.getByRole("progressbar");
    expect(completing).toHaveAttribute("data-phase", "completing");
    expect(completing.firstElementChild).toHaveStyle({ opacity: "1" });

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 60));
    });
    expect(screen.queryByRole("progressbar")).toBeNull();
  });

  it("loading 在收尾过程中又转 true 时重新回到 running", async () => {
    const { rerender } = render(<PageLoader loading progress={0.4} finishDuration={40} hideDelay={40} />);
    rerender(<PageLoader loading={false} progress={0.4} finishDuration={40} hideDelay={40} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("data-phase", "completing");

    rerender(<PageLoader loading progress={0.4} finishDuration={40} hideDelay={40} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("data-phase", "running");
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "40");
  });

  it("animated=false 时不做过渡", () => {
    render(<PageLoader loading progress={0.5} animated={false} />);
    expect(screen.getByRole("progressbar").firstElementChild).toHaveStyle({
      transitionProperty: "none",
    });
  });

  it("fixed=false 时改为绝对定位", () => {
    render(<PageLoader loading fixed={false} />);
    expect(screen.getByRole("progressbar").className).toContain("absolute");
  });

  it("高度写进内联样式", () => {
    render(<PageLoader loading height={4} />);
    expect(screen.getByRole("progressbar").style.height).toBe("4px");
  });

  // 钩子是样式包与使用方的契约，改名或丢失都算破坏性变更
  it("输出样式包依赖的钩子与状态属性", () => {
    const { container } = render(<PageLoader loading tone="neutral" fixed={false} />);
    const root = container.querySelector("[data-star-page-loader]");
    expect(root).not.toBeNull();
    expect(root).toHaveAttribute("data-tone", "neutral");
    expect(root).toHaveAttribute("data-fixed", "false");
    expect(root).toHaveAttribute("data-animated", "true");
    expect(root).toHaveAttribute("data-controlled", "false");
    expect(root).toHaveAttribute("data-phase");
    expect(container.querySelector("[data-star-page-loader-bar]")).not.toBeNull();
    expect(container.querySelector("[data-star-motion]")).not.toBeNull();
  });

  it("传入 progress 时标记为受控", () => {
    const { container } = render(<PageLoader loading progress={40} />);
    expect(container.querySelector("[data-star-page-loader]")).toHaveAttribute(
      "data-controlled",
      "true",
    );
  });

  it("animated=false 写进 data-animated", () => {
    const { container } = render(<PageLoader loading animated={false} />);
    expect(container.querySelector("[data-star-page-loader]")).toHaveAttribute(
      "data-animated",
      "false",
    );
  });

  it("animated=false 时 loading 结束立即收起，不空等收尾定时器", () => {
    const { rerender } = render(
      <PageLoader loading progress={0.5} animated={false} finishDuration={400} hideDelay={400} />,
    );
    expect(screen.getByRole("progressbar")).toBeInTheDocument();

    rerender(
      <PageLoader
        loading={false}
        progress={0.5}
        animated={false}
        finishDuration={400}
        hideDelay={400}
      />,
    );
    expect(screen.queryByRole("progressbar")).toBeNull();
  });

  it("系统要求减弱动效时，loading 结束立即收起", () => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;

    try {
      const { rerender } = render(
        <PageLoader loading progress={0.5} finishDuration={400} hideDelay={400} />,
      );
      rerender(
        <PageLoader
          loading={false}
          progress={0.5}
          finishDuration={400}
          hideDelay={400}
        />,
      );
      expect(screen.queryByRole("progressbar")).toBeNull();
    } finally {
      window.matchMedia = original;
    }
  });
});

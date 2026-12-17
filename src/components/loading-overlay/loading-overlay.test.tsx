import { describe, expect, it, vi } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoadingOverlay } from "./loading-overlay";

describe("LoadingOverlay", () => {
  it("默认不渲染任何节点", () => {
    render(<LoadingOverlay />);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("延迟结束前不显示，延迟后出现", async () => {
    vi.useFakeTimers();
    try {
      render(<LoadingOverlay loading delay={120} minDuration={0} />);
      expect(screen.queryByRole("status")).toBeNull();

      act(() => {
        vi.advanceTimersByTime(119);
      });
      expect(screen.queryByRole("status")).toBeNull();

      act(() => {
        vi.advanceTimersByTime(1);
      });
      expect(screen.getByRole("status")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("delay=0 时立即显示并带上可访问名称", () => {
    render(<LoadingOverlay loading delay={0} label="正在保存" />);
    expect(screen.getByRole("status", { name: "正在保存" })).toBeInTheDocument();
  });

  it("描述会关联到无障碍描述", () => {
    render(
      <LoadingOverlay loading delay={0} label="上传中" description="共 3 个文件" />,
    );
    const status = screen.getByRole("status");
    expect(status).toHaveAccessibleDescription("共 3 个文件");
  });

  it("满足最短可见时长后才卸载", async () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(
        <LoadingOverlay loading delay={0} minDuration={300} animated={false} />,
      );
      expect(screen.getByRole("status")).toBeInTheDocument();

      rerender(<LoadingOverlay loading={false} delay={0} minDuration={300} animated={false} />);
      // 立刻隐藏但仍在 DOM 里等最短时长
      act(() => {
        vi.advanceTimersByTime(200);
      });
      expect(screen.queryByRole("status")).not.toBeNull();

      act(() => {
        vi.advanceTimersByTime(120);
      });
      expect(screen.queryByRole("status")).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("未达到延迟就取消，不会闪一下遮罩", () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<LoadingOverlay loading delay={200} />);
      rerender(<LoadingOverlay loading={false} delay={200} />);
      act(() => {
        vi.advanceTimersByTime(400);
      });
      expect(screen.queryByRole("status")).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("fullscreen 形态锁住 body 滚动并在卸载后还原", async () => {
    document.body.style.overflow = "scroll";
    const { unmount } = render(
      <LoadingOverlay loading variant="fullscreen" delay={0} minDuration={0} />,
    );
    await waitFor(() => expect(document.body.style.overflow).toBe("hidden"));
    unmount();
    await waitFor(() => expect(document.body.style.overflow).toBe("scroll"));
    document.body.style.overflow = "";
  });

  it("blocking=false 时不拦截指针事件", () => {
    render(<LoadingOverlay loading delay={0} blocking={false} />);
    expect(screen.getByRole("status").className).toContain("pointer-events-none");
  });

  it("退场期间不再拦截指针事件", () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(
        <LoadingOverlay loading delay={0} minDuration={0} />,
      );
      rerender(<LoadingOverlay loading={false} delay={0} minDuration={0} />);

      const status = screen.queryByRole("status");
      expect(status).not.toBeNull();
      expect(status?.className).toContain("pointer-events-none");
    } finally {
      vi.useRealTimers();
    }
  });

  it("点击遮罩触发 onClick", async () => {
    const onClick = vi.fn();
    render(<LoadingOverlay loading delay={0} onClick={onClick} />);
    await userEvent.click(screen.getByRole("status"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("children 覆盖默认内容", () => {
    render(
      <LoadingOverlay loading delay={0} label="不该出现">
        自定义内容
      </LoadingOverlay>,
    );
    expect(screen.getByText("自定义内容")).toBeInTheDocument();
    expect(screen.queryByText("不该出现")).toBeNull();
  });

  // 钩子是样式包与使用方的契约，改名或丢失都算破坏性变更
  it("输出样式包依赖的钩子与状态属性", () => {
    const { container } = render(
      <LoadingOverlay loading delay={0} blur={4} onClick={() => {}} blocking />,
    );
    const root = container.querySelector("[data-star-loading-overlay]");
    expect(root).not.toBeNull();
    expect(root).toHaveAttribute("data-variant", "overlay");
    expect(root).toHaveAttribute("data-visible", "true");
    expect(root).toHaveAttribute("data-blocking", "true");
    expect(root).toHaveAttribute("data-blurred", "true");
    expect(root).toHaveAttribute("data-clickable", "true");
    expect(container.querySelector("[data-star-loading-overlay-backdrop]")).not.toBeNull();
    expect(container.querySelector("[data-star-loading-overlay-panel]")).not.toBeNull();
    expect(container.querySelector("[data-star-motion]")).not.toBeNull();
  });

  it("未设置模糊与点击时状态属性为 false", () => {
    const { container } = render(<LoadingOverlay loading delay={0} />);
    const root = container.querySelector("[data-star-loading-overlay]");
    expect(root).toHaveAttribute("data-blurred", "false");
    expect(root).toHaveAttribute("data-clickable", "false");
  });
});

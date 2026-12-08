import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Alert } from "./alert";

describe("Alert", () => {
  it("信息与成功使用 status，警告与危险升级为 alert", () => {
    const { rerender } = render(<Alert tone="info" title="已保存" />);
    expect(screen.getByRole("status")).toHaveTextContent("已保存");

    rerender(<Alert tone="danger" title="同步失败" />);
    expect(screen.getByRole("alert")).toHaveTextContent("同步失败");
  });

  it("渲染说明、动作与关闭按钮", async () => {
    const onClose = vi.fn();
    render(
      <Alert
        title="有更新"
        description="刷新后生效"
        action={<button type="button">立即刷新</button>}
        closable
        onClose={onClose}
      />,
    );

    expect(screen.getByText("刷新后生效")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "立即刷新" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "关闭提示" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("banner 与隐藏图标 / 色条", () => {
    const { container } = render(
      <Alert banner tone="warning" title="维护通知" icon={false} showBar={false} />,
    );
    const root = container.firstElementChild as HTMLElement;

    expect(root).toHaveAttribute("data-banner", "true");
    expect(root).not.toHaveAttribute("data-animated", "false");
    expect(container.querySelector("[data-star-alert-bar]")).toBeNull();
  });
});

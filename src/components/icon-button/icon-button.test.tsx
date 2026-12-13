import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IconButton } from "./icon-button";

const icon = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

describe("IconButton", () => {
  it("badge 角标随图标渲染", () => {
    const { container } = render(<IconButton label="通知" icon={icon} badge={3} />);
    expect(container.textContent).toContain("3");
  });

  it("把 label 写进 aria-label，并默认作为提示", () => {
    render(<IconButton label="新增" icon={icon} />);

    expect(screen.getByRole("button", { name: "新增" })).toBeInTheDocument();
    // 收起状态的提示被 aria-hidden 移出无障碍树，断言 DOM 需要显式包含隐藏节点
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveTextContent("新增");
  });

  it("tooltip 可自定义或关闭", () => {
    const { rerender } = render(
      <IconButton label="同步" icon={icon} tooltip="立即同步" />,
    );
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveTextContent("立即同步");

    rerender(<IconButton label="同步" icon={icon} tooltip={false} />);
    expect(screen.queryByRole("tooltip", { hidden: true })).not.toBeInTheDocument();
  });

  it("三档尺寸写进内联宽高", () => {
    const { rerender } = render(<IconButton label="小" icon={icon} size="sm" />);
    expect(screen.getByRole("button", { name: "小" })).toHaveStyle({
      width: "30px",
      height: "30px",
    });

    rerender(<IconButton label="大" icon={icon} size="lg" />);
    expect(screen.getByRole("button", { name: "大" })).toHaveStyle({
      width: "44px",
      height: "44px",
    });
  });

  it("点击与禁用", async () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <IconButton label="收藏" icon={icon} onClick={onClick} />,
    );
    await userEvent.click(screen.getByRole("button", { name: "收藏" }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(<IconButton label="收藏" icon={icon} disabled onClick={onClick} />);
    await userEvent.click(screen.getByRole("button", { name: "收藏" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

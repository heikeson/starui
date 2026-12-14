import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { LoadingButton } from "./loading-button";

describe("LoadingButton", () => {
  it("加载时禁用并标记 aria-busy，同时保留原文案占位", () => {
    render(<LoadingButton loading>发布</LoadingButton>);
    const button = screen.getByRole("button");

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toHaveTextContent("发布");
    expect(screen.getByRole("status", { name: "处理中" })).toBeInTheDocument();
  });

  it("非加载态渲染转圈之外的正常内容", () => {
    render(<LoadingButton>发布</LoadingButton>);

    expect(screen.getByRole("button")).toHaveTextContent("发布");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("加载中点击被拦截，并支持自定义加载文案与读屏名称", () => {
    const onClick = vi.fn();
    render(
      <LoadingButton loading loadingText="正在发布" loadingLabel="发布中" onClick={onClick}>
        发布
      </LoadingButton>,
    );
    const button = screen.getByRole("button");

    fireEvent.click(button);

    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole("status", { name: "发布中" })).toBeInTheDocument();
    expect(screen.getByText("正在发布")).toBeVisible();
  });
});

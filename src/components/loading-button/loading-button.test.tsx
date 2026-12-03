import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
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
});

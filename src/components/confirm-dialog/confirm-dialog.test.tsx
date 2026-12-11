import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ConfirmDialog, ConfirmProvider, useConfirm } from "./confirm-dialog";

function ConfirmDemo({ onResult }: { onResult: (ok: boolean) => void }) {
  const confirm = useConfirm();
  return (
    <button
      type="button"
      onClick={() => void confirm({ title: "删除文章？", tone: "danger" }).then(onResult)}
    >
      删除
    </button>
  );
}

describe("ConfirmDialog", () => {
  it("渲染标题、说明与默认按钮，并回传确认", async () => {
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        title="删除文章？"
        description="删除后不可恢复"
        tone="danger"
        onConfirm={onConfirm}
      />,
    );

    expect(screen.getByRole("heading", { name: "删除文章？" })).toBeInTheDocument();
    expect(screen.getByText("删除后不可恢复")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "确认" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);

    await userEvent.click(screen.getByRole("button", { name: "取消" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("loading 时禁用两个按钮", () => {
    render(
      <ConfirmDialog open onOpenChange={() => {}} title="停用？" loading onConfirm={() => {}} />,
    );

    expect(screen.getByRole("button", { name: /处理中/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: "取消" })).toBeDisabled();
  });
});

describe("ConfirmProvider", () => {
  it("确认时解析 true", async () => {
    const onResult = vi.fn();
    render(
      <ConfirmProvider>
        <ConfirmDemo onResult={onResult} />
      </ConfirmProvider>,
    );

    await userEvent.click(screen.getByRole("button", { name: "删除" }));
    await userEvent.click(await screen.findByRole("button", { name: "确认" }));
    await waitFor(() => expect(onResult).toHaveBeenCalledWith(true));
  });

  it("取消时解析 false", async () => {
    const onResult = vi.fn();
    render(
      <ConfirmProvider>
        <ConfirmDemo onResult={onResult} />
      </ConfirmProvider>,
    );

    await userEvent.click(screen.getByRole("button", { name: "删除" }));
    await userEvent.click(await screen.findByRole("button", { name: "取消" }));
    await waitFor(() => expect(onResult).toHaveBeenCalledWith(false));
  });

  it("缺少 Provider 时给出明确错误", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      expect(() => render(<ConfirmDemo onResult={() => {}} />)).toThrow(
        "useConfirm 必须放在 <ConfirmProvider> 内部使用",
      );
    } finally {
      spy.mockRestore();
    }
  });
});

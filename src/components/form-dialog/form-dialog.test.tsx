import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormDialog } from "./form-dialog";

describe("FormDialog", () => {
  it("渲染标题、说明与默认脚注，并回传提交", async () => {
    const onSubmit = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <FormDialog
        open
        onOpenChange={onOpenChange}
        title="新建文章"
        description="保存后进入草稿箱"
        onSubmit={onSubmit}
      >
        <label>
          标题
          <input />
        </label>
      </FormDialog>,
    );

    expect(screen.getByRole("heading", { name: "新建文章" })).toBeInTheDocument();
    expect(screen.getByText("保存后进入草稿箱")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "保存" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);

    await userEvent.click(screen.getByRole("button", { name: "取消" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("loading 时禁用脚注，并显示处理中文案", () => {
    render(
      <FormDialog
        open
        onOpenChange={() => {}}
        title="编辑"
        onSubmit={() => {}}
        loading
        submitText="更新"
      />,
    );

    expect(screen.getByRole("button", { name: /提交中/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: "取消" })).toBeDisabled();
  });

  it("支持 ⌘/Ctrl + Enter 提交，关闭后不再监听", async () => {
    const onSubmit = vi.fn();
    const { rerender } = render(
      <FormDialog open onOpenChange={() => {}} title="快捷提交" onSubmit={onSubmit}>
        内容
      </FormDialog>,
    );

    await userEvent.keyboard("{Control>}{Enter}{/Control}");
    expect(onSubmit).toHaveBeenCalledTimes(1);

    rerender(
      <FormDialog open={false} onOpenChange={() => {}} title="快捷提交" onSubmit={onSubmit}>
        内容
      </FormDialog>,
    );
    await userEvent.keyboard("{Control>}{Enter}{/Control}");
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("自定义 footer 覆盖默认按钮", () => {
    render(
      <FormDialog
        open
        onOpenChange={() => {}}
        title="自定义"
        onSubmit={() => {}}
        footer={<button type="button">自定义提交</button>}
      >
        内容
      </FormDialog>,
    );

    expect(screen.getByRole("button", { name: "自定义提交" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "保存" })).not.toBeInTheDocument();
  });
});

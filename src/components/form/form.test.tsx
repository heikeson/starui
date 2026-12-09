import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Form, FormItem, useForm } from "./form";
import { Input } from "../input";
import { Button } from "../button";

function Demo({ onSubmit }: { onSubmit?: (values: Record<string, unknown>) => void }) {
  const form = useForm({ email: "" });
  return (
    <Form form={form} onSubmit={onSubmit}>
      <FormItem name="email" label="邮箱" required help="用于登录">
        <Input type="email" />
      </FormItem>
      <Button htmlType="submit">提交</Button>
    </Form>
  );
}

describe("Form", () => {
  it("渲染标签并关联控件", () => {
    render(<Demo />);
    expect(screen.getByRole("textbox")).toHaveAccessibleName(/邮箱/);
    expect(screen.getByText("用于登录")).toBeVisible();
  });

  it("required 显示星号", () => {
    render(<Demo />);
    expect(screen.getByText("*")).toBeVisible();
  });

  it("layout 写入 data 标记", () => {
    const { container } = render(<Form layout="inline"><FormItem label="名称"><Input /></FormItem></Form>);
    expect(container.querySelector("form")).toHaveAttribute("data-layout", "inline");
  });

  it("requiredMark=optional 显示可选", () => {
    render(<Form requiredMark="optional"><FormItem label="昵称"><Input /></FormItem></Form>);
    expect(screen.getByText("可选")).toBeVisible();
  });

  it("提交空必填项显示错误", async () => {
    const onSubmit = vi.fn();
    render(<Demo onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole("button", { name: "提交" }));
    expect(screen.getByRole("alert")).toHaveTextContent("此项为必填");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("填写后提交回传值", async () => {
    const onSubmit = vi.fn();
    render(<Demo onSubmit={onSubmit} />);
    await userEvent.type(screen.getByRole("textbox"), "a@b.com");
    await userEvent.click(screen.getByRole("button", { name: "提交" }));
    expect(onSubmit).toHaveBeenCalledWith({ email: "a@b.com" });
  });

  it("validateTrigger=onChange 即时校验", async () => {
    function Live() {
      const form = useForm({ name: "" });
      return (
        <Form form={form} validateTrigger="onChange">
          <FormItem name="name" label="名称" required>
            <Input />
          </FormItem>
        </Form>
      );
    }
    render(<Live />);
    await userEvent.type(screen.getByRole("textbox"), "a");
    await userEvent.clear(screen.getByRole("textbox"));
    expect(screen.getByRole("alert")).toHaveTextContent("此项为必填");
  });

  it("useForm.reset 清空值与错误", async () => {
    function ResetDemo() {
      const form = useForm({ name: "初始" });
      return (
        <>
          <Form form={form}>
            <FormItem name="name" label="名称" required>
              <Input />
            </FormItem>
          </Form>
          <button type="button" onClick={() => form.reset()}>重置</button>
        </>
      );
    }
    render(<ResetDemo />);
    await userEvent.clear(screen.getByRole("textbox"));
    await userEvent.click(screen.getByRole("button", { name: "重置" }));
    expect(screen.getByRole("textbox")).toHaveValue("初始");
  });

  it("render 函数拿到字段状态", () => {
    render(
      <Form>
        <FormItem name="age" label="年龄">
          {({ value, onChange }) => (
            <input aria-label="年龄输入" value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} />
          )}
        </FormItem>
      </Form>,
    );
    expect(screen.getByRole("textbox", { name: "年龄输入" })).toBeVisible();
  });

  it("FormItem 脱离 Form 抛错", () => {
    expect(() => render(<FormItem label="孤立"><Input /></FormItem>)).toThrow("FormItem 必须放在 <Form> 内部使用");
  });

  it("省略 name 时 label 仍指向控件，但不会接管值", () => {
    function NoNameDemo() {
      const form = useForm({ x: "" });
      return (
        <Form form={form}>
          <FormItem label="昵称">
            <Input placeholder="昵称输入" />
          </FormItem>
        </Form>
      );
    }

    render(<NoNameDemo />);
    const input = screen.getByPlaceholderText("昵称输入");

    expect(input.id).not.toBe("");
    // React 把 htmlFor 渲染成 DOM 的 for 属性
    expect(screen.getByText("昵称")).toHaveAttribute("for", input.id);
    expect(input).toHaveAccessibleName(/昵称/);
    // 没有 name 就不该被写成受控输入
    expect(input).not.toHaveAttribute("value");
  });
});

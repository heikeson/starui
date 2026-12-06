import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Form, FormItem, useForm } from "./form";
import { Input } from "../input";
import { Button } from "../button";

describe("Form 校验与布局", () => {
  it("validateTrigger=onBlur 在失焦时校验", async () => {
    render(
      <Form validateTrigger="onBlur">
        <FormItem name="name" label="名称" required>
          <Input />
        </FormItem>
      </Form>,
    );
    await userEvent.click(screen.getByRole("textbox"));
    await userEvent.tab();
    expect(screen.getByRole("alert")).toHaveTextContent("此项为必填");
  });

  it("pattern 规则提交时给出自定义错误", async () => {
    render(
      <Form>
        <FormItem name="email" label="邮箱" rule={{ pattern: /@/, message: "缺少 @" }}>
          <Input />
        </FormItem>
        <Button htmlType="submit">提交</Button>
      </Form>,
    );
    await userEvent.type(screen.getByRole("textbox"), "abc");
    await userEvent.click(screen.getByRole("button", { name: "提交" }));
    expect(screen.getByRole("alert")).toHaveTextContent("缺少 @");
  });

  it("labelWidth 落到 label 内联宽度", () => {
    const { container } = render(
      <Form layout="horizontal" labelWidth={88}>
        <FormItem name="name" label="名称">
          <Input />
        </FormItem>
      </Form>,
    );
    const label = container.querySelector("label") as HTMLLabelElement;
    expect(label.style.width).toBe("88px");
  });

  it("form status 写入 data-status", () => {
    const { container } = render(<Form status="warning"><FormItem label="名称"><Input /></FormItem></Form>);
    expect(container.querySelector("form")).toHaveAttribute("data-status", "warning");
  });

  it("requiredMark=false 隐藏必填星号", () => {
    render(
      <Form requiredMark={false}>
        <FormItem name="name" label="名称" required>
          <Input />
        </FormItem>
      </Form>,
    );
    expect(screen.queryByText("*")).toBeNull();
  });

  it("submit 返回 false 时 onEnd 不触发", async () => {
    const onSubmit = vi.fn();
    render(
      <Form onSubmit={onSubmit}>
        <FormItem name="name" label="名称" required>
          <Input />
        </FormItem>
        <Button htmlType="submit">提交</Button>
      </Form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "提交" }));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("useForm.setFieldValue 可编程回写", async () => {
    function Demo() {
      const form = useForm({ name: "" });
      return (
        <Form form={form}>
          <FormItem name="name" label="名称">
            <Input />
          </FormItem>
          <button type="button" onClick={() => form.setFieldValue("name", "程序写入")}>
            写入
          </button>
        </Form>
      );
    }
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "写入" }));
    expect(screen.getByRole("textbox")).toHaveValue("程序写入");
  });
});

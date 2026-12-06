import { useState } from "react";
import { Button, Form, FormItem, Input, useForm } from "@heikeson/starui";

/** 表单：布局 / 标签对齐 / 必填标记 / 校验时机与 useForm 提交回传。 */
export function FormDemo() {
  const form = useForm({ email: "", nickname: "" });
  const [submitted, setSubmitted] = useState("");

  return (
    <div className="flex flex-col gap-6">
      <Form
        form={form}
        layout="horizontal"
        labelWidth={72}
        requiredMark="optional"
        validateTrigger="onChange"
        onSubmit={(values) => setSubmitted(JSON.stringify(values))}
      >
        <FormItem name="email" label="邮箱" required help="用于登录与找回密码">
          <Input type="email" placeholder="you@example.com" />
        </FormItem>
        <FormItem name="nickname" label="昵称">
          <Input placeholder="最多 12 个字" />
        </FormItem>
        <div className="flex gap-2 sm:pl-[84px]">
          <Button htmlType="submit">提交</Button>
          <Button type="text" onClick={() => form.reset()}>
            重置
          </Button>
        </div>
      </Form>

      <Form layout="inline" requiredMark={false}>
        <FormItem name="keyword" label="关键词">
          <Input placeholder="搜索组件" />
        </FormItem>
        <FormItem name="status" label="状态" status="warning" help="inline 布局">
          <Input defaultValue="待确认" />
        </FormItem>
        <Button size="sm">查询</Button>
      </Form>

      {submitted ? (
        <p className="rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] px-3 py-2 text-xs text-[var(--star-fg-2)]">
          提交值：{submitted}
        </p>
      ) : null}
    </div>
  );
}

import { useState } from "react";
import { Button, Form, FormItem, Input, useForm } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 表单：布局 / 标签对齐 / 必填标记 / 校验时机与 useForm 提交回传。 */
export function FormDemo() {
  const { t } = useI18n();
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
        <FormItem
          name="email"
          label={t("邮箱", "Email")}
          required
          help={t("用于登录与找回密码", "Used for sign-in and password recovery")}
        >
          <Input type="email" placeholder="you@example.com" />
        </FormItem>
        <FormItem name="nickname" label={t("昵称", "Nickname")}>
          <Input placeholder={t("最多 12 个字", "Up to 12 characters")} />
        </FormItem>
        <div className="flex gap-2 sm:pl-[84px]">
          <Button htmlType="submit">{t("提交", "Submit")}</Button>
          <Button type="text" onClick={() => form.reset()}>
            {t("重置", "Reset")}
          </Button>
        </div>
      </Form>

      <Form layout="inline" requiredMark={false}>
        <FormItem name="keyword" label={t("关键词", "Keyword")}>
          <Input placeholder={t("搜索组件", "Search components")} />
        </FormItem>
        <FormItem name="status" label={t("状态", "Status")} status="warning" help={t("inline 布局", "inline layout")}>
          <Input defaultValue={t("待确认", "Pending")} />
        </FormItem>
        <Button size="sm">{t("查询", "Search")}</Button>
      </Form>

      {submitted ? (
        <p className="rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] px-3 py-2 text-xs text-[var(--star-fg-2)]">
          {t("提交值：", "Submitted: ")}
          {submitted}
        </p>
      ) : null}
    </div>
  );
}

import { useState } from "react";
import {
  Button,
  Form,
  FormDialog,
  FormItem,
  Input,
  Switch,
  Textarea,
  useForm,
} from "@heikeson/starui";

/** 表单弹窗：默认脚注、固定头尾、正文滚动与提交加载态。 */
export function FormDialogDemo() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState("");
  const form = useForm({ title: "", summary: "", published: true });

  function submit() {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setOpen(false);
      setSubmitted(form.values.title ? String(form.values.title) : "未命名文章");
    }, 700);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setOpen(true)}>新建文章</Button>
        {submitted ? <span className="text-xs text-[var(--star-fg-3)]">已保存：{submitted}</span> : null}
      </div>

      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="新建文章"
        description="保存后进入草稿箱，可继续编辑；⌘/Ctrl + Enter 可提交。"
        onSubmit={submit}
        submitText="保存草稿"
        loading={loading}
      >
        <Form form={form} layout="vertical" requiredMark>
          <FormItem name="title" label="标题" required>
            <Input placeholder="文章标题" />
          </FormItem>
          <FormItem name="summary" label="摘要">
            <Textarea placeholder="用于列表与分享卡片" rows={3} />
          </FormItem>
          <FormItem name="published" label="立即发布">
            <Switch
              checked={Boolean(form.values.published)}
              onCheckedChange={(checked) => form.setFieldValue("published", checked)}
            />
          </FormItem>
        </Form>
      </FormDialog>
    </div>
  );
}

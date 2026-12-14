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
import { useI18n } from "../../i18n";

/** 表单弹窗：默认脚注、固定头尾、正文滚动与提交加载态。 */
export function FormDialogDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const form = useForm({ title: "", summary: "", published: true });

  function submit() {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setOpen(false);
      setSubmitted(String(form.values.title ?? ""));
    }, 700);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setOpen(true)}>{t("新建文章", "New article")}</Button>
        {submitted !== null ? (
          <span className="text-xs text-[var(--star-fg-3)]">
            {t("已保存：", "Saved: ")}
            {submitted || t("未命名文章", "Untitled article")}
          </span>
        ) : null}
      </div>

      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title={t("新建文章", "New article")}
        description={t(
          "保存后进入草稿箱，可继续编辑；⌘/Ctrl + Enter 可提交。",
          "Saved as a draft and can be edited further; press ⌘/Ctrl + Enter to submit.",
        )}
        onSubmit={submit}
        submitText={t("保存草稿", "Save draft")}
        loading={loading}
      >
        <Form form={form} layout="vertical" requiredMark>
          <FormItem name="title" label={t("标题", "Title")} required>
            <Input placeholder={t("文章标题", "Article title")} />
          </FormItem>
          <FormItem name="summary" label={t("摘要", "Summary")}>
            <Textarea placeholder={t("用于列表与分享卡片", "Shown in lists and share cards")} rows={3} />
          </FormItem>
          <FormItem name="published" label={t("立即发布", "Publish now")}>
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

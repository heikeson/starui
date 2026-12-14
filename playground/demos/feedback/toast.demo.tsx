import { Button, useToast } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 轻提示：Provider + useToast，portal 渲染到 body。 */
export function ToastDemo() {
  const { t } = useI18n();
  const { toast } = useToast();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: t("已保存草稿", "Draft saved"),
              description: t(
                "3 秒后自动同步到云端。",
                "Will sync to the cloud automatically in 3 seconds.",
              ),
            })
          }
        >
          {t("信息提示", "Info toast")}
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: t("发布成功", "Published successfully"),
              description: t("v0.1.1 已推送到 npm。", "v0.1.1 has been pushed to npm."),
              variant: "success",
            })
          }
        >
          {t("成功提示", "Success toast")}
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: t("同步失败", "Sync failed"),
              description: t("网络超时，请稍后重试。", "Network timed out, please try again later."),
              variant: "error",
            })
          }
        >
          {t("错误提示", "Error toast")}
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: t("容量接近上限", "Storage nearing limit"),
              description: t(
                "warning 语气，1.8 秒后自动消失。",
                "Warning tone, disappears automatically after 1.8 seconds.",
              ),
              variant: "warning",
              duration: 1800,
            })
          }
        >
          {t("警告提示", "Warning toast")}
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: t("可手动关闭", "Manually dismissible"),
              description: t(
                "closable=true，不自动消失。",
                "closable=true, does not disappear automatically.",
              ),
              duration: 60 * 60 * 1000,
              closable: true,
            })
          }
        >
          {t("可关闭", "Closable")}
        </Button>
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        {t(
          "默认 4000ms 自动消失；duration / closable / max 均可按条或按 Provider 配置。",
          "Disappears automatically after 4000ms by default; duration / closable / max can be configured per toast or per Provider.",
        )}
      </p>
    </div>
  );
}

import { Button, useToast } from "@heikeson/starui";

/** 轻提示：Provider + useToast，portal 渲染到 body。 */
export function ToastDemo() {
  const { toast } = useToast();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          onClick={() =>
            toast({ title: "已保存草稿", description: "3 秒后自动同步到云端。" })
          }
        >
          信息提示
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: "发布成功",
              description: "v0.1.1 已推送到 npm。",
              variant: "success",
            })
          }
        >
          成功提示
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: "同步失败",
              description: "网络超时，请稍后重试。",
              variant: "error",
            })
          }
        >
          错误提示
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: "容量接近上限",
              description: "warning 语气，1.8 秒后自动消失。",
              variant: "warning",
              duration: 1800,
            })
          }
        >
          警告提示
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: "可手动关闭",
              description: "closable=true，不自动消失。",
              duration: 60 * 60 * 1000,
              closable: true,
            })
          }
        >
          可关闭
        </Button>
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        默认 4000ms 自动消失；duration / closable / max 均可按条或按 Provider 配置。
      </p>
    </div>
  );
}

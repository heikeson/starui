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
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        默认 4000ms 自动消失，位置由 ToastProvider 的 position 决定。
      </p>
    </div>
  );
}

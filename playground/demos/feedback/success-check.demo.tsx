import { useState } from "react";
import { Button, SuccessCheck } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 状态对勾：圆圈淡入 + 勾选描边，支持三档尺寸、失败语气与关闭动画。 */
export function SuccessCheckDemo() {
  const { t } = useI18n();
  const [replay, setReplay] = useState(0);

  return (
    <div className="flex flex-col gap-5">
      <div key={replay} className="flex flex-wrap items-center gap-6">
        <SuccessCheck size="sm" />
        <SuccessCheck />
        <SuccessCheck size="lg" label={t("保存成功", "Saved successfully")} />
        <SuccessCheck tone="danger" label={t("校验失败", "Validation failed")} />
        <SuccessCheck variant="cross" showLabel label={t("删除失败", "Delete failed")} />
        <SuccessCheck variant="warning" showLabel label={t("需要确认", "Confirmation needed")} />
        <SuccessCheck animated={false} label={t("静态对勾", "Static check")} />
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setReplay((value) => value + 1)}>
          {t("重播描边", "Replay stroke")}
        </Button>
        <span className="text-xs text-[var(--star-fg-3)]">
          {t(
            "圆圈淡入 + 路径按 dashoffset 描出",
            "Circle fades in + path drawn via dashoffset",
          )}
        </span>
      </div>
    </div>
  );
}

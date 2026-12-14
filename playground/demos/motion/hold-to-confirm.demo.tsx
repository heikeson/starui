import { useState } from "react";
import { HoldToConfirm } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 长按确认：环形进度走满才触发，松手回弹。 */
export function HoldToConfirmDemo() {
  const { t } = useI18n();
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <HoldToConfirm
          tone="danger"
          label={t("按住删除工作区", "Hold to delete workspace")}
          holdingLabel={t("继续按住…", "Keep holding…")}
          doneLabel={t("已删除", "Deleted")}
          onConfirm={() => setCount((current) => current + 1)}
        />
        <HoldToConfirm
          variant="ring"
          tone="primary"
          size="sm"
          label={t("ring · 小号", "ring · small")}
          onConfirm={() => setCount((current) => current + 1)}
        />
        <HoldToConfirm
          variant="fill"
          size="lg"
          label={t("fill · 大号", "fill · large")}
          onConfirm={() => setCount((current) => current + 1)}
        />
        <HoldToConfirm
          label={t("按住发布", "Hold to publish")}
          doneLabel={t("已发布", "Published")}
          onConfirm={() => setCount((current) => current + 1)}
        />
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        {t(
          `已完成 ${count} 次 · 默认 1.2s，提前松手或移出按钮回弹；键盘按住空格/回车同样有效。`,
          `Completed ${count} times · 1.2s by default; releasing early or leaving the button springs back; holding Space/Enter works too.`,
        )}
      </p>
    </div>
  );
}

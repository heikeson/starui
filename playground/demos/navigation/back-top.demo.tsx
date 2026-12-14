import { useCallback, useRef, useState } from "react";
import { BackTop, Switch } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 回到顶部：这里用一个内部滚动容器演示，避免和页面滚动打架。 */
export function BackTopDemo() {
  const { t } = useI18n();
  const boxRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(false);
  const getTarget = useCallback(() => boxRef.current, []);

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={boxRef}
        data-star-scroll=""
        className="relative h-56 overflow-y-auto rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4"
      >
        <div className="flex flex-col gap-2 text-xs leading-relaxed text-[var(--star-fg-2)]">
          {Array.from({ length: 18 }, (_, index) => (
            <p key={index}>
              {t(
                `第 ${index + 1} 行：滚动超过 100px 后右下角会出现按钮，点击平滑回到顶部。`,
                `Line ${index + 1}: after scrolling past 100px, a button appears at bottom right; click it to smoothly return to the top.`,
              )}
            </p>
          ))}
        </div>
      </div>
      <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
        <Switch
          size="sm"
          checked={progress}
          onCheckedChange={setProgress}
          aria-label={t("显示进度环", "Show progress ring")}
        />
        {t("进度环", "Progress ring")} {progress ? t("开", "On") : t("关", "Off")}
      </label>
      <BackTop
        threshold={100}
        target={getTarget}
        label={t("回到列表顶部", "Back to top of list")}
        variant={progress ? "progress" : "icon"}
      />
    </div>
  );
}

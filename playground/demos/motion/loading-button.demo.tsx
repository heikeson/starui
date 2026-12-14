import { useEffect, useRef, useState } from "react";
import { LoadingButton } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 加载按钮：加载时宽度不跳，点一下会模拟 1.6s 请求。 */
export function LoadingButtonDemo() {
  const { t } = useI18n();
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  function run() {
    if (loading) return;
    setLoading(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setLoading(false);
    }, 1600);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <LoadingButton loading={loading} onClick={run}>
          {t("保存并发布", "Save and publish")}
        </LoadingButton>
        <LoadingButton loading={loading} variant="outline" onClick={run}>
          {t("拉取最新数据", "Fetch latest data")}
        </LoadingButton>
        <LoadingButton loading variant="secondary">
          {t("常驻加载态", "Always loading")}
        </LoadingButton>
        <LoadingButton
          loading
          loadingText={t("正在同步…", "Syncing…")}
          delay={300}
          type="primary"
        >
          {t("延迟 300ms", "Delay 300ms")}
        </LoadingButton>
        <LoadingButton loading loadingText={t("校验中", "Validating")} type="dashed">
          {t("自定义加载文案", "Custom loading label")}
        </LoadingButton>
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        {t(
          "原文案透明占位、转圈叠在中间，所以按钮宽度与同行元素都不会被推开。",
          "The original label keeps its space invisibly and the spinner overlays the center, so neither the button width nor sibling elements shift.",
        )}
      </p>
    </div>
  );
}

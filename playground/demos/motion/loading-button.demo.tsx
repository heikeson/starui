import { useEffect, useRef, useState } from "react";
import { LoadingButton } from "@heikeson/starui";

/** 加载按钮：加载时宽度不跳，点一下会模拟 1.6s 请求。 */
export function LoadingButtonDemo() {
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
          保存并发布
        </LoadingButton>
        <LoadingButton loading={loading} variant="outline" onClick={run}>
          拉取最新数据
        </LoadingButton>
        <LoadingButton loading variant="secondary">
          常驻加载态
        </LoadingButton>
        <LoadingButton loading loadingText="正在同步…" delay={300} type="primary">
          延迟 300ms
        </LoadingButton>
        <LoadingButton loading loadingText="校验中" type="dashed">
          自定义加载文案
        </LoadingButton>
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        原文案透明占位、转圈叠在中间，所以按钮宽度与同行元素都不会被推开。
      </p>
    </div>
  );
}

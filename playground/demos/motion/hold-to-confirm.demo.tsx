import { useState } from "react";
import { HoldToConfirm } from "@heikeson/starui";

/** 长按确认：环形进度走满才触发，松手回弹。 */
export function HoldToConfirmDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <HoldToConfirm
          tone="danger"
          label="按住删除工作区"
          holdingLabel="继续按住…"
          doneLabel="已删除"
          onConfirm={() => setCount((current) => current + 1)}
        />
        <HoldToConfirm
          variant="ring"
          tone="primary"
          size="sm"
          label="ring · 小号"
          onConfirm={() => setCount((current) => current + 1)}
        />
        <HoldToConfirm
          variant="fill"
          size="lg"
          label="fill · 大号"
          onConfirm={() => setCount((current) => current + 1)}
        />
        <HoldToConfirm
          label="按住发布"
          doneLabel="已发布"
          onConfirm={() => setCount((current) => current + 1)}
        />
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        已完成 {count} 次 · 默认 1.2s，提前松手或移出按钮回弹；键盘按住空格/回车同样有效。
      </p>
    </div>
  );
}

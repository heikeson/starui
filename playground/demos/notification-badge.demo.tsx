import { useState } from "react";
import { Button, NotificationBadge } from "@heikeson/starui";

/** 角标：数字 / 圆点 / showZero，数字变化时重播弹跳；也可作为附件贴到左上、右下。 */
export function NotificationBadgeDemo() {
  const [count, setCount] = useState(3);
  const [replay, setReplay] = useState(0);

  return (
    <div className="flex flex-wrap items-center gap-8">
      <div className="flex items-center gap-2">
        <NotificationBadge key={replay} count={count} />
        <Button size="sm" variant="outline" onClick={() => setCount((value) => value + 1)}>
          未读 +1
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setCount(0)}>
          清零
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setReplay((value) => value + 1)}>
          重播
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <NotificationBadge count={0} />
        <NotificationBadge count={0} showZero />
        <NotificationBadge count={128} max={99} />
        <NotificationBadge dot />
        <NotificationBadge count={5} size="sm" />
        <NotificationBadge count={5} variant="outline" tone="primary" />
        <NotificationBadge count={12} variant="outline" />
      </div>

      <div className="flex items-center gap-6">
        {(["top-left", "top-right", "bottom-left"] as const).map((position) => (
          <span key={position} className="relative inline-grid size-10 place-items-center rounded-[10px] bg-[var(--star-surface-2)]">
            收件箱
            <NotificationBadge count={position.length} position={position} ring />
          </span>
        ))}
      </div>
    </div>
  );
}

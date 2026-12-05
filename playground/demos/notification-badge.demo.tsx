import { useState } from "react";
import { Avatar, Button, NotificationBadge } from "@heikeson/starui";

/** 未读角标：数字形态、超上限、圆点、贴着头像；点「+1」可以看到数字变化时重播弹跳。 */
export function NotificationBadgeDemo() {
  const [count, setCount] = useState(3);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-8">
        <NotificationBadge count={count} />
        <NotificationBadge count={128} />
        <NotificationBadge dot tone="primary" />

        <span className="relative inline-flex">
          <Avatar alt="Heikeson" size="lg" />
          <NotificationBadge
            count={count}
            className="absolute -right-1 -top-1 ring-2 ring-[var(--star-surface)]"
          />
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setCount((value) => value + 1)}>
          未读 +1
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setCount(0)}>
          清零
        </Button>
      </div>
    </div>
  );
}

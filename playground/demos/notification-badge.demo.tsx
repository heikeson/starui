import { Avatar, NotificationBadge } from "@heikeson/starui";

/** 未读角标：数字形态、超上限、圆点、以及贴着头像的定位用法。 */
export function NotificationBadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <NotificationBadge count={3} />
      <NotificationBadge count={128} />
      <NotificationBadge dot tone="primary" />

      <span className="relative inline-flex">
        <Avatar alt="Heikeson" size="lg" />
        <NotificationBadge
          count={5}
          className="absolute -right-1 -top-1 ring-2 ring-[var(--star-surface)]"
        />
      </span>
    </div>
  );
}

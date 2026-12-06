import { useState, type CSSProperties, type ReactNode } from "react";
import { Button, NotificationBadge } from "@heikeson/starui";

const POSITIONS = ["top-left", "top-right", "bottom-left", "bottom-right"] as const;
const COUNTS = [2, 3, 9, 12];

/** 角标：数字 / 圆点 / showZero，数字变化时重播弹跳；也可作为附件贴到左上、右下。 */
export function NotificationBadgeDemo() {
  const [count, setCount] = useState(3);
  const [replay, setReplay] = useState(0);
  const forms: { label: string; node: ReactNode }[] = [
    { label: "默认", node: <NotificationBadge count={3} /> },
    { label: "超过上限", node: <NotificationBadge count={128} max={99} /> },
    { label: "空值圆点", node: <NotificationBadge count={0} /> },
    { label: "零值数字", node: <NotificationBadge count={0} showZero /> },
    { label: "仅圆点", node: <NotificationBadge dot /> },
    { label: "小号", node: <NotificationBadge count={5} size="sm" /> },
    {
      label: "描边",
      node: <NotificationBadge count={12} variant="outline" tone="primary" />,
    },
    { label: "满值", node: <NotificationBadge count={99} /> },
  ];

  return (
    <div className="flex w-full max-w-4xl flex-col gap-4">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Interactive
            </p>
            <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">数字变化与重播</h3>
          </div>
          <span className="text-[11px] text-[var(--star-fg-3)]">清零会退回圆点</span>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="inline-flex size-12 items-center justify-center rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)]">
            <NotificationBadge key={replay} count={count} />
          </span>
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
        <p className="mt-3 text-[11px] text-[var(--star-fg-3)]">
          数字变化时内部数值重新挂载并弹跳一次；点「重播」会从头播放。
        </p>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Forms
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">形态</h3>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {forms.map(({ label, node }) => (
              <div
                key={label}
                className="flex min-w-0 items-center justify-between gap-2 rounded-[var(--star-radius-sm)] border border-[var(--star-border)] px-3 py-2"
              >
                <span className="truncate text-[11px] text-[var(--star-fg-3)]">{label}</span>
                <span className="flex shrink-0 justify-end">{node}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Anchored
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">四角挂载</h3>
          <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-9">
            {POSITIONS.map((position, index) => (
              <div key={position} className="flex flex-col items-center gap-2">
                <span
                  style={{ "--star-badge-ring": "var(--star-surface-2)" } as CSSProperties}
                  className="relative inline-flex h-12 min-w-24 items-center justify-center whitespace-nowrap rounded-[10px] bg-[var(--star-surface-2)] px-3 text-[11px] text-[var(--star-fg-2)]"
                >
                  收件箱
                  <NotificationBadge count={COUNTS[index]} position={position} ring />
                </span>
                <span className="text-[10px] tabular-nums text-[var(--star-fg-3)]">
                  {position}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[10px] text-[var(--star-fg-3)]">
            外圈可用 <code className="text-[var(--star-fg-2)]">--star-badge-ring</code> 跟随容器底色。
          </p>
        </section>
      </div>
    </div>
  );
}

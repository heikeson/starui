import { Countdown } from "@heikeson/starui";

/** 倒计时：目标时间给 Date 或时间戳；到点停在 00:00 并触发一次 onEnd。 */
export function CountdownDemo() {
  const inOneHour = Date.now() + 60 * 60 * 1000;
  const inThreeDays = Date.now() + 3 * 24 * 60 * 60 * 1000;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-baseline gap-3">
        <span className="text-xl font-semibold">
          <Countdown to={inOneHour} />
        </span>
        <span className="text-xs text-[var(--star-fg-3)]">限时优惠还剩</span>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-sm">
          <Countdown to={inThreeDays} />
        </span>
        <span className="text-xs text-[var(--star-fg-3)]">含天数</span>
      </div>
      <div className="flex items-baseline gap-3">
        <Countdown to={inOneHour} format="HH:mm:ss" size="lg" />
        <span className="text-xs text-[var(--star-fg-3)]">format=HH:mm:ss · size=lg</span>
      </div>
      <div className="flex items-center gap-3">
        <Countdown to={inThreeDays} variant="blocks" size="sm" />
        <span className="text-xs text-[var(--star-fg-3)]">blocks 版式</span>
      </div>
    </div>
  );
}

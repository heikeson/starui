import { useEffect, useState } from "react";
import { Button, PageLoader, Switch, type PageLoaderTone } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 顶部进度条：假进度、受控进度、语气与高度。 */
export function PageLoaderDemo() {
  const { t } = useI18n();
  // 假进度：loading 转 true 后由组件自己推进，这里只负责在 1.8s 后置回 false
  const [fake, setFake] = useState(false);
  // 受控进度：由下面这段 effect 按 8% 步进推进
  const [controlled, setControlled] = useState(false);
  const [value, setValue] = useState(0);

  const [tone, setTone] = useState<PageLoaderTone>("primary");
  const [height, setHeight] = useState(2);
  const [animated, setAnimated] = useState(true);

  // 假进度：1.8 秒后自动结束，模拟一次导航
  useEffect(() => {
    if (!fake) return;
    const timer = window.setTimeout(() => setFake(false), 1800);
    return () => window.clearTimeout(timer);
  }, [fake]);

  // 受控进度：每 110ms 推进 8%，到 100% 停住再收起
  useEffect(() => {
    if (!controlled) return;
    const timer = window.setInterval(() => {
      setValue((current) => {
        if (current >= 1) {
          window.clearInterval(timer);
          return 1;
        }
        return Math.min(1, current + 0.08);
      });
    }, 110);
    return () => window.clearInterval(timer);
  }, [controlled]);

  // 到 100% 后停一下再收起，让「完成」这一帧被看到
  useEffect(() => {
    if (!controlled || value < 1) return;
    const timer = window.setTimeout(() => {
      setControlled(false);
      setValue(0);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [controlled, value]);

  return (
    <div className="flex flex-col gap-6">
      {/* 假进度 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("假进度：不知道确切进度时", "Fake progress: when exact progress is unknown")}
        </span>
        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          {t(
            "快速冲到约 30%，之后指数逼近 90% 但永不到达，把最后 10% 留给真正的完成信号。曲线按",
            "Roughly 30% quickly, then approaches 90% exponentially without ever reaching it, leaving the last 10% for the real completion signal. The curve is calculated by ",
          )}
          <strong className="text-[var(--star-fg-2)]">{t("时间", "time")}</strong>
          {t(
            "计算而不是按帧，高刷屏不会跑得更快，后台标签页回来时也不会卡在半路。",
            " rather than frame, so high-refresh displays don't run faster and returning from a background tab won't leave it stuck halfway.",
          )}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" onClick={() => setFake(true)}>
            {t("开始加载", "Start loading")}
          </Button>
          <span className="text-xs text-[var(--star-fg-3)]">
            {t(
              `loading=${String(fake)}，1.8s 后自动结束`,
              `loading=${String(fake)}, ends automatically after 1.8s`,
            )}
          </span>
        </div>
        <div className="relative h-14 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)]">
          <span className="absolute inset-0 grid place-items-center text-xs text-[var(--star-fg-3)]">
            {t(
              "假进度 · fixed=false，便于在预览里观察",
              "Fake progress · fixed=false, easier to observe in the preview",
            )}
          </span>
          <PageLoader
            loading={fake}
            fixed={false}
            tone={tone}
            height={height}
            animated={animated}
          />
        </div>
      </div>

      {/* 受控进度 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("受控进度：知道确切百分比时", "Controlled progress: when exact percentage is known")}
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" onClick={() => setControlled(true)}>
            {t("模拟上传", "Simulate upload")}
          </Button>
          <span className="text-xs tabular-nums text-[var(--star-fg-3)]">
            progress = {value.toFixed(2)}
          </span>
        </div>
        <div className="relative h-14 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)]">
          <span className="absolute inset-0 grid place-items-center text-xs text-[var(--star-fg-3)]">
            {t("受控进度 · tone=neutral", "Controlled progress · tone=neutral")}
          </span>
          <PageLoader loading={controlled} progress={value} fixed={false} tone="neutral" />
        </div>
      </div>

      {/* 外观参数 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("外观与开关", "Appearance and switches")}
        </span>
        <div className="flex flex-wrap items-center gap-4 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={tone === "primary" ? "primary" : "outline"}
              onClick={() => setTone("primary")}
            >
              primary
            </Button>
            <Button
              size="sm"
              variant={tone === "neutral" ? "primary" : "outline"}
              onClick={() => setTone("neutral")}
            >
              neutral
            </Button>
          </div>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            {t("高度", "Height")}
            <input
              type="range"
              min={1}
              max={8}
              value={height}
              onChange={(event) => setHeight(Number(event.target.value))}
              aria-label={t("进度条高度", "Progress bar height")}
              className="w-24 accent-[var(--star-primary)]"
            />
            <span className="tabular-nums">{height}px</span>
          </label>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            <Switch checked={animated} onCheckedChange={setAnimated} />
            animated
          </label>
        </div>
        <div className="relative h-14 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)]">
          <span className="absolute inset-0 grid place-items-center text-xs text-[var(--star-fg-3)]">
            {tone} · {height}px · animated={String(animated)}
          </span>
          <PageLoader
            loading={fake}
            fixed={false}
            tone={tone}
            height={height}
            animated={animated}
          />
        </div>
      </div>

      {/* 收尾说明 */}
      <div className="flex flex-col gap-2 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("收尾为什么分两段", "Why finishing takes two phases")}
        </span>
        <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
          {t("先补到 100%（", "First completes to 100% (")}
          <code>finishDuration</code>
          {t("，默认 240ms），停住，再淡出（", ", default 240ms), pauses, then fades out (")}
          <code>hideDelay</code>
          {t(
            "，默认 200ms）。一段到底的话「到 100%」和「变透明」同时发生，看起来像没跑完就消失了。",
            ", default 200ms). If done in one phase, reaching 100% and turning transparent happen at the same time, making it look like it vanished before finishing.",
          )}
        </p>
        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          {t("阶段写在 ", "Phases are exposed on ")}
          <code>data-phase</code>
          {t(
            " 上（running / completing / fading），可以用 CSS 针对不同阶段做样式，例如完成时闪一下主色。",
            " (running / completing / fading), so CSS can style each phase, e.g. flashing the primary color on completion.",
          )}
        </p>
      </div>
    </div>
  );
}

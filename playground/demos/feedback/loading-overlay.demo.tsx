import { useEffect, useState } from "react";
import {
  Badge,
  Button,
  LoadingOverlay,
  Progress,
  Skeleton,
  Spinner,
  Switch,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 加载遮罩：三种形态、防闪烁、文案槽位与可点击遮罩。 */
export function LoadingOverlayDemo() {
  const { t } = useI18n();
  // 每块演示各持一个开关：共用一个 state 会让「点一个按钮全部亮起」
  const [overlayOn, setOverlayOn] = useState(false);
  const [inlineOn, setInlineOn] = useState(false);
  const [fullscreenOn, setFullscreenOn] = useState(false);
  const [shortOn, setShortOn] = useState(false);
  const [delayedOn, setDelayedOn] = useState(false);
  const [copyOn, setCopyOn] = useState(false);
  const [customOn, setCustomOn] = useState(false);
  const [clickOn, setClickOn] = useState(false);

  const [blocking, setBlocking] = useState(true);
  const [delayOn, setDelayOn] = useState(true);
  const [blur, setBlur] = useState(0);

  // 真实场景里 loading 由数据请求驱动；这里用定时器模拟「请求结束」
  useEffect(() => {
    if (!overlayOn) return;
    const timer = window.setTimeout(() => setOverlayOn(false), 1600);
    return () => window.clearTimeout(timer);
  }, [overlayOn]);

  useEffect(() => {
    if (!inlineOn) return;
    const timer = window.setTimeout(() => setInlineOn(false), 1600);
    return () => window.clearTimeout(timer);
  }, [inlineOn]);

  useEffect(() => {
    if (!fullscreenOn) return;
    const timer = window.setTimeout(() => setFullscreenOn(false), 2200);
    return () => window.clearTimeout(timer);
  }, [fullscreenOn]);

  useEffect(() => {
    if (!shortOn) return;
    const timer = window.setTimeout(() => setShortOn(false), 200);
    return () => window.clearTimeout(timer);
  }, [shortOn]);

  useEffect(() => {
    if (!delayedOn) return;
    const timer = window.setTimeout(() => setDelayedOn(false), 200);
    return () => window.clearTimeout(timer);
  }, [delayedOn]);

  useEffect(() => {
    if (!copyOn) return;
    const timer = window.setTimeout(() => setCopyOn(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copyOn]);

  useEffect(() => {
    if (!customOn) return;
    const timer = window.setTimeout(() => setCustomOn(false), 1600);
    return () => window.clearTimeout(timer);
  }, [customOn]);

  useEffect(() => {
    if (!clickOn) return;
    const timer = window.setTimeout(() => setClickOn(false), 4000);
    return () => window.clearTimeout(timer);
  }, [clickOn]);

  return (
    <div className="flex flex-col gap-6">
      {/* 三种形态 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("三种形态", "Three variants")}
        </span>
        <div className="pg-demo-grid">
          <div className="relative flex min-h-36 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-[var(--star-fg)]">overlay</span>
              <span className="text-xs leading-relaxed text-[var(--star-fg-3)]">
                {t(
                  "覆盖最近的定位祖先，页面其余部分仍可操作",
                  "Covers the nearest positioned ancestor; the rest of the page stays interactive",
                )}
              </span>
            </div>
            <Button size="sm" variant="outline" onClick={() => setOverlayOn(true)}>
              {t("播放", "Play")}
            </Button>
            <LoadingOverlay
              loading={overlayOn}
              variant="overlay"
              label={t("正在加载数据", "Loading data")}
              description={t("大约需要 1 秒", "Takes about 1 second")}
              minDuration={800}
              onClick={() => setOverlayOn(false)}
            />
          </div>

          <div className="relative flex min-h-36 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-[var(--star-fg)]">inline</span>
              <span className="text-xs leading-relaxed text-[var(--star-fg-3)]">
                {t(
                  "内联占位，撑起一块区域而不是盖住它",
                  "Inline placeholder that takes up space instead of covering it",
                )}
              </span>
            </div>
            <Button size="sm" variant="outline" onClick={() => setInlineOn(true)}>
              {t("播放", "Play")}
            </Button>
            <LoadingOverlay
              loading={inlineOn}
              variant="inline"
              label={t("内联加载中", "Loading inline")}
            />
          </div>

          <div className="flex min-h-36 flex-col justify-between gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-[var(--star-fg)]">fullscreen</span>
              <span className="text-xs leading-relaxed text-[var(--star-fg-3)]">
                {t(
                  "挂到 body，锁页面滚动，退场后自动解锁",
                  "Mounted on body, locks page scroll and unlocks on exit",
                )}
              </span>
            </div>
            <Button size="sm" variant="outline" onClick={() => setFullscreenOn(true)}>
              {t("播放", "Play")}
            </Button>
          </div>
        </div>
      </div>

      {/* 全屏参数 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("全屏阻塞与参数", "Fullscreen blocking and options")}
        </span>
        <div className="flex flex-wrap items-center gap-4 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
          <Button size="sm" onClick={() => setFullscreenOn(true)}>
            {t("打开全屏遮罩", "Open fullscreen overlay")}
          </Button>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            <Switch checked={blocking} onCheckedChange={setBlocking} />
            {t("拦截指针", "Block pointer")}
          </label>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            <Switch checked={delayOn} onCheckedChange={setDelayOn} />
            {t("延迟 120ms", "Delay 120ms")}
          </label>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            {t("背景模糊", "Background blur")}
            <input
              type="range"
              min={0}
              max={8}
              value={blur}
              onChange={(event) => setBlur(Number(event.target.value))}
              aria-label={t("背景模糊程度", "Background blur amount")}
              className="w-24 accent-[var(--star-primary)]"
            />
            <span className="tabular-nums">{blur}px</span>
          </label>
        </div>
        <LoadingOverlay
          loading={fullscreenOn}
          variant="fullscreen"
          label={t("正在提交变更", "Submitting changes")}
          description={t(
            "请勿关闭页面，完成后会自动返回",
            "Please do not close the page; it will return automatically when done",
          )}
          blur={blur}
          blocking={blocking}
          delay={delayOn ? 120 : 0}
          minDuration={600}
          onClick={() => setFullscreenOn(false)}
        />
      </div>

      {/* 防闪烁 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t(
            "防闪烁：短任务不该闪一下遮罩",
            "Anti-flicker: short tasks shouldn't flash the overlay",
          )}
        </span>
        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          {t(
            "同样的 200ms 任务，左边不延迟会闪一下，右边 ",
            "For the same 200ms task, the left one flashes without a delay, while the right one ",
          )}
          <code>delay=120</code>
          {t(
            " 全程看不到遮罩。遮罩出现后点一下可关闭。",
            " never shows the overlay at all. Once the overlay appears, click it to dismiss.",
          )}
        </p>
        <div className="pg-demo-grid">
          <div className="relative flex min-h-32 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <span className="text-xs text-[var(--star-fg-2)]">
              200ms · delay=0
              <br />
              <span className="text-[var(--star-fg-3)]">
                {t("遮罩会闪一下", "Overlay flashes briefly")}
              </span>
            </span>
            <Button size="sm" variant="outline" onClick={() => setShortOn(true)}>
              {t("播放", "Play")}
            </Button>
            <LoadingOverlay
              loading={shortOn}
              label={t("闪一下", "Flash")}
              minDuration={200}
              onClick={() => setShortOn(false)}
            />
          </div>

          <div className="relative flex min-h-32 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <span className="text-xs text-[var(--star-fg-2)]">
              200ms · delay=120
              <br />
              <span className="text-[var(--star-fg-3)]">
                {t("全程看不到遮罩", "Overlay never appears")}
              </span>
            </span>
            <Button size="sm" variant="outline" onClick={() => setDelayedOn(true)}>
              {t("播放", "Play")}
            </Button>
            <LoadingOverlay
              loading={delayedOn}
              delay={120}
              minDuration={200}
              label={t("延迟显示", "Delayed display")}
              onClick={() => setDelayedOn(false)}
            />
          </div>
        </div>
      </div>

      {/* 文案与自定义内容 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("文案与自定义内容", "Copy and custom content")}
        </span>
        <div className="pg-demo-grid">
          <div className="relative flex min-h-36 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[var(--star-fg-2)]">label + description</span>
              <span className="text-xs text-[var(--star-fg-3)]">
                {t("默认形态：转圈 + 两行文案", "Default: spinner + two lines of copy")}
              </span>
            </div>
            <Button size="sm" variant="outline" onClick={() => setCopyOn(true)}>
              {t("播放", "Play")}
            </Button>
            <LoadingOverlay
              loading={copyOn}
              label={t("正在同步 12 个文件", "Syncing 12 files")}
              description={t("剩余 3 个", "3 remaining")}
              minDuration={800}
              onClick={() => setCopyOn(false)}
            />
          </div>

          <div className="relative flex min-h-36 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[var(--star-fg-2)]">
                {t("children 自定义", "custom children")}
              </span>
              <span className="text-xs text-[var(--star-fg-3)]">
                {t(
                  "传 children 后忽略默认文案与转圈",
                  "Passing children ignores the default copy and spinner",
                )}
              </span>
            </div>
            <Button size="sm" variant="outline" onClick={() => setCustomOn(true)}>
              {t("播放", "Play")}
            </Button>
            <LoadingOverlay loading={customOn} onClick={() => setCustomOn(false)}>
              <div className="flex w-56 flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Spinner size="sm" label="" />
                  <span className="text-sm font-medium text-[var(--star-fg)]">
                    {t("生成报告中", "Generating report")}
                  </span>
                  <Badge variant="neutral">62%</Badge>
                </div>
                <Progress value={62} label={t("生成进度", "Generation progress")} />
                <Skeleton className="h-1.5 w-3/4" />
              </div>
            </LoadingOverlay>
          </div>
        </div>
      </div>

      {/* 可点击遮罩 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("可点击遮罩与无障碍角色", "Clickable overlay and accessibility role")}
        </span>
        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          {t("传 ", "Passing ")}
          <code>onClick</code>
          {t(" 后遮罩可点击（这里用来取消），", " makes the overlay clickable (here used to cancel); ")}
          <code>role=&quot;alertdialog&quot;</code>
          {t(
            " 适合阻塞式确认，读屏会立即播报。",
            " suits blocking confirmations and is announced immediately by screen readers.",
          )}
        </p>
        <div className="relative flex min-h-24 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
          <span className="text-xs text-[var(--star-fg-3)]">
            {t("遮罩出现后点任意位置关闭", "Click anywhere to dismiss once the overlay appears")}
          </span>
          <Button size="sm" variant="outline" onClick={() => setClickOn(true)}>
            {t("播放", "Play")}
          </Button>
          <LoadingOverlay
            loading={clickOn}
            role="alertdialog"
            label={t("点击遮罩取消", "Click overlay to cancel")}
            description={t("正在上传，点一下停止", "Uploading, click to stop")}
            onClick={() => setClickOn(false)}
          />
        </div>
      </div>
    </div>
  );
}

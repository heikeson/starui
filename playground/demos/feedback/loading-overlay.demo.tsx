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

/** 加载遮罩：三种形态、防闪烁、文案槽位与可点击遮罩。 */
export function LoadingOverlayDemo() {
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
        <span className="text-sm font-semibold text-[var(--star-fg)]">三种形态</span>
        <div className="pg-demo-grid">
          <div className="relative flex min-h-36 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-[var(--star-fg)]">overlay</span>
              <span className="text-xs leading-relaxed text-[var(--star-fg-3)]">
                覆盖最近的定位祖先，页面其余部分仍可操作
              </span>
            </div>
            <Button size="sm" variant="outline" onClick={() => setOverlayOn(true)}>
              播放
            </Button>
            <LoadingOverlay
              loading={overlayOn}
              variant="overlay"
              label="正在加载数据"
              description="大约需要 1 秒"
              minDuration={800}
              onClick={() => setOverlayOn(false)}
            />
          </div>

          <div className="relative flex min-h-36 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-[var(--star-fg)]">inline</span>
              <span className="text-xs leading-relaxed text-[var(--star-fg-3)]">
                内联占位，撑起一块区域而不是盖住它
              </span>
            </div>
            <Button size="sm" variant="outline" onClick={() => setInlineOn(true)}>
              播放
            </Button>
            <LoadingOverlay loading={inlineOn} variant="inline" label="内联加载中" />
          </div>

          <div className="flex min-h-36 flex-col justify-between gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-[var(--star-fg)]">fullscreen</span>
              <span className="text-xs leading-relaxed text-[var(--star-fg-3)]">
                挂到 body，锁页面滚动，退场后自动解锁
              </span>
            </div>
            <Button size="sm" variant="outline" onClick={() => setFullscreenOn(true)}>
              播放
            </Button>
          </div>
        </div>
      </div>

      {/* 全屏参数 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">全屏阻塞与参数</span>
        <div className="flex flex-wrap items-center gap-4 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
          <Button size="sm" onClick={() => setFullscreenOn(true)}>
            打开全屏遮罩
          </Button>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            <Switch checked={blocking} onCheckedChange={setBlocking} />
            拦截指针
          </label>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            <Switch checked={delayOn} onCheckedChange={setDelayOn} />
            延迟 120ms
          </label>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            背景模糊
            <input
              type="range"
              min={0}
              max={8}
              value={blur}
              onChange={(event) => setBlur(Number(event.target.value))}
              aria-label="背景模糊程度"
              className="w-24 accent-[var(--star-primary)]"
            />
            <span className="tabular-nums">{blur}px</span>
          </label>
        </div>
        <LoadingOverlay
          loading={fullscreenOn}
          variant="fullscreen"
          label="正在提交变更"
          description="请勿关闭页面，完成后会自动返回"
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
          防闪烁：短任务不该闪一下遮罩
        </span>
        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          同样的 200ms 任务，左边不延迟会闪一下，右边 <code>delay=120</code> 全程看不到遮罩。
          遮罩出现后点一下可关闭。
        </p>
        <div className="pg-demo-grid">
          <div className="relative flex min-h-32 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <span className="text-xs text-[var(--star-fg-2)]">
              200ms · delay=0
              <br />
              <span className="text-[var(--star-fg-3)]">遮罩会闪一下</span>
            </span>
            <Button size="sm" variant="outline" onClick={() => setShortOn(true)}>
              播放
            </Button>
            <LoadingOverlay
              loading={shortOn}
              label="闪一下"
              minDuration={200}
              onClick={() => setShortOn(false)}
            />
          </div>

          <div className="relative flex min-h-32 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <span className="text-xs text-[var(--star-fg-2)]">
              200ms · delay=120
              <br />
              <span className="text-[var(--star-fg-3)]">全程看不到遮罩</span>
            </span>
            <Button size="sm" variant="outline" onClick={() => setDelayedOn(true)}>
              播放
            </Button>
            <LoadingOverlay
              loading={delayedOn}
              delay={120}
              minDuration={200}
              label="延迟显示"
              onClick={() => setDelayedOn(false)}
            />
          </div>
        </div>
      </div>

      {/* 文案与自定义内容 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">文案与自定义内容</span>
        <div className="pg-demo-grid">
          <div className="relative flex min-h-36 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[var(--star-fg-2)]">label + description</span>
              <span className="text-xs text-[var(--star-fg-3)]">默认形态：转圈 + 两行文案</span>
            </div>
            <Button size="sm" variant="outline" onClick={() => setCopyOn(true)}>
              播放
            </Button>
            <LoadingOverlay
              loading={copyOn}
              label="正在同步 12 个文件"
              description="剩余 3 个"
              minDuration={800}
              onClick={() => setCopyOn(false)}
            />
          </div>

          <div className="relative flex min-h-36 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[var(--star-fg-2)]">children 自定义</span>
              <span className="text-xs text-[var(--star-fg-3)]">
                传 children 后忽略默认文案与转圈
              </span>
            </div>
            <Button size="sm" variant="outline" onClick={() => setCustomOn(true)}>
              播放
            </Button>
            <LoadingOverlay loading={customOn} onClick={() => setCustomOn(false)}>
              <div className="flex w-56 flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Spinner size="sm" label="" />
                  <span className="text-sm font-medium text-[var(--star-fg)]">生成报告中</span>
                  <Badge variant="neutral">62%</Badge>
                </div>
                <Progress value={62} label="生成进度" />
                <Skeleton className="h-1.5 w-3/4" />
              </div>
            </LoadingOverlay>
          </div>
        </div>
      </div>

      {/* 可点击遮罩 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          可点击遮罩与无障碍角色
        </span>
        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          传 <code>onClick</code> 后遮罩可点击（这里用来取消），
          <code>role=&quot;alertdialog&quot;</code> 适合阻塞式确认，读屏会立即播报。
        </p>
        <div className="relative flex min-h-24 flex-col justify-between gap-3 overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
          <span className="text-xs text-[var(--star-fg-3)]">
            遮罩出现后点任意位置关闭
          </span>
          <Button size="sm" variant="outline" onClick={() => setClickOn(true)}>
            播放
          </Button>
          <LoadingOverlay
            loading={clickOn}
            role="alertdialog"
            label="点击遮罩取消"
            description="正在上传，点一下停止"
            onClick={() => setClickOn(false)}
          />
        </div>
      </div>
    </div>
  );
}

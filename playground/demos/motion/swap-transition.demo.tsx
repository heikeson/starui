import { useState } from "react";
import { Badge, Button, SwapTransition, type SwapTransitionVariant } from "@heikeson/starui";

const VARIANTS: Array<{ id: SwapTransitionVariant; hint: string }> = [
  { id: "fade", hint: "纯透明度交替，最克制" },
  { id: "blur", hint: "旧内容虚化淡出，新内容从虚化里浮出来" },
  { id: "scale", hint: "从 0.96 放大落定，适合卡片与指标" },
  { id: "flip", hint: "沿 X 轴翻转后换内容，适合开关与布尔状态" },
  { id: "slide", hint: "旧内容向上走、新内容从下进，适合步骤切换" },
];

/** 三种加载结果，高度差别明显，用来观察容器是否平滑过渡 */
type LoadState = "loading" | "success" | "error";

/** 组件切换：五种形态、高度自动过渡与四种独立用法。 */
export function SwapTransitionDemo() {
  // 主演示：形态 + 状态
  const [variant, setVariant] = useState<SwapTransitionVariant>("fade");
  const [state, setState] = useState<LoadState>("loading");
  const [duration, setDuration] = useState(180);

  // 用法一：布尔状态
  const [enabled, setEnabled] = useState(false);
  // 用法二：步骤
  const [step, setStep] = useState(0);
  // 用法三：标签页
  const [tab, setTab] = useState<"usage" | "api">("usage");

  const STEPS = ["选择文件", "确认配置", "开始导入"];

  return (
    <div className="flex flex-col gap-6">
      {/* 形态与高度过渡 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">形态与高度过渡</span>

        <div className="flex flex-wrap items-center gap-2">
          {VARIANTS.map((item) => (
            <Button
              key={item.id}
              size="sm"
              variant={variant === item.id ? "primary" : "outline"}
              onClick={() => setVariant(item.id)}
            >
              {item.id}
            </Button>
          ))}
        </div>
        <span className="text-xs text-[var(--star-fg-3)]">
          {VARIANTS.find((item) => item.id === variant)?.hint}
        </span>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1">
            {(["loading", "success", "error"] as const).map((item) => (
              <Button
                key={item}
                size="sm"
                variant={state === item ? "primary" : "ghost"}
                onClick={() => setState(item)}
              >
                {item}
              </Button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            时长
            <input
              type="range"
              min={80}
              max={600}
              step={20}
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
              aria-label="过渡时长"
              className="w-28 accent-[var(--star-primary)]"
            />
            <span className="tabular-nums">{duration}ms</span>
          </label>
        </div>

        <div className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
          <SwapTransition value={state} variant={variant} duration={duration}>
            {state === "loading" ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[var(--star-fg-2)]">加载中…</span>
                  <Badge variant="neutral">等待</Badge>
                </div>
                <span className="text-xs text-[var(--star-fg-3)]">
                  这一态最矮，切到 error 时容器会平滑长高。
                </span>
              </div>
            ) : state === "success" ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--star-fg)]">构建完成</span>
                  <Badge variant="success">成功</Badge>
                </div>
                <p className="text-xs text-[var(--star-fg-2)]">耗时 42s，覆盖率 82%。</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--star-fg)]">构建失败</span>
                  <Badge variant="danger">失败</Badge>
                </div>
                <p className="text-xs text-[var(--star-fg-2)]">
                  第 128 行类型不匹配。修复后重试，或查看完整日志。
                </p>
                <p className="text-xs text-[var(--star-fg-3)]">
                  这一态最高，切回 loading 时容器会平滑收短。
                </p>
              </div>
            )}
          </SwapTransition>
        </div>

        <p className="text-xs text-[var(--star-fg-3)]">
          高度由组件自己处理，不需要任何开关。切换 loading → error 时注意下面这条锚线不动。
        </p>
        <div className="rounded-[var(--star-radius-sm)] border border-dashed border-[var(--star-border)] px-3 py-2 text-xs text-[var(--star-fg-3)]">
          锚点：换内容时这段始终停在原位
        </div>
      </div>

      {/* 四种用法，各自独立 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">三种用法（各自独立）</span>
        <div className="pg-demo-grid">
          {/* flip：布尔状态 */}
          <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--star-fg-2)]">
                flip · 布尔状态
              </span>
              <Button size="sm" variant="ghost" onClick={() => setEnabled((current) => !current)}>
                {enabled ? "停用" : "启用"}
              </Button>
            </div>
            <div className="grid h-16 place-items-center rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)]">
              <SwapTransition value={String(enabled)} variant="flip">
                <span
                  className={
                    enabled
                      ? "text-base font-semibold text-[var(--star-success)]"
                      : "text-base font-semibold text-[var(--star-fg-3)]"
                  }
                >
                  {enabled ? "已启用" : "已停用"}
                </span>
              </SwapTransition>
            </div>
            <p className="text-xs text-[var(--star-fg-3)]">
              沿 X 轴翻转 90°，中间那一帧几乎看不清。
            </p>
          </div>

          {/* slide：步骤 */}
          <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <span className="text-xs font-medium text-[var(--star-fg-2)]">slide · 步骤切换</span>
            <div className="grid h-16 place-items-center overflow-hidden rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)]">
              <SwapTransition value={step} variant="slide">
                <span className="text-base font-semibold text-[var(--star-fg)]">
                  {step + 1}. {STEPS[step]}
                </span>
              </SwapTransition>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={step === 0}
                onClick={() => setStep((current) => Math.max(0, current - 1))}
              >
                上一步
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={step === STEPS.length - 1}
                onClick={() => setStep((current) => Math.min(STEPS.length - 1, current + 1))}
              >
                下一步
              </Button>
            </div>
            <p className="text-xs text-[var(--star-fg-3)]">
              旧步骤向上走、新步骤从下进，方向一致。
            </p>
          </div>

          {/* fade：标签页 */}
          <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <span className="text-xs font-medium text-[var(--star-fg-2)]">fade · 标签页</span>
            <div className="flex gap-1">
              {(["usage", "api"] as const).map((item) => (
                <Button
                  key={item}
                  size="sm"
                  variant={tab === item ? "primary" : "ghost"}
                  onClick={() => setTab(item)}
                >
                  {item === "usage" ? "用法" : "API"}
                </Button>
              ))}
            </div>
            <div className="min-h-16 rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-3">
              <SwapTransition value={tab} variant="fade">
                <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                  {tab === "usage"
                    ? "把要切换的内容包进来，value 变化即触发过渡。适合标签页这类「位置固定、内容整体替换」的场景。"
                    : "value、variant、duration、animated、className。高度由组件自己处理，不需要开关。"}
                </p>
              </SwapTransition>
            </div>
            <p className="text-xs text-[var(--star-fg-3)]">
              位置固定、内容整体替换时用它最自然。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

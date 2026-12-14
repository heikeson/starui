import { useState } from "react";
import { Badge, Button, SwapTransition, type SwapTransitionVariant } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 三种加载结果，高度差别明显，用来观察容器是否平滑过渡 */
type LoadState = "loading" | "success" | "error";

/** 组件切换：五种形态、高度自动过渡与四种独立用法。 */
export function SwapTransitionDemo() {
  const { t } = useI18n();
  const variants: Array<{ id: SwapTransitionVariant; hint: string }> = [
    { id: "fade", hint: t("纯透明度交替，最克制", "Pure opacity cross-fade, the most restrained") },
    { id: "blur", hint: t("旧内容虚化淡出，新内容从虚化里浮出来", "Old content blurs out; new content floats out from blur") },
    { id: "scale", hint: t("从 0.96 放大落定，适合卡片与指标", "Scales up from 0.96 and settles, good for cards and metrics") },
    { id: "flip", hint: t("沿 X 轴翻转后换内容，适合开关与布尔状态", "Flips along the X axis to swap content, good for toggles and booleans") },
    { id: "slide", hint: t("旧内容向上走、新内容从下进，适合步骤切换", "Old content moves up and new content enters from below, good for steps") },
  ];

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

  const steps = [t("选择文件", "Select file"), t("确认配置", "Confirm config"), t("开始导入", "Start import")];

  return (
    <div className="flex flex-col gap-6">
      {/* 形态与高度过渡 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("形态与高度过渡", "Variant and height transition")}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {variants.map((item) => (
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
          {variants.find((item) => item.id === variant)?.hint}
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
            {t("时长", "Duration")}
            <input
              type="range"
              min={80}
              max={600}
              step={20}
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
              aria-label={t("过渡时长", "Transition duration")}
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
                  <span className="text-sm text-[var(--star-fg-2)]">{t("加载中…", "Loading…")}</span>
                  <Badge variant="neutral">{t("等待", "Pending")}</Badge>
                </div>
                <span className="text-xs text-[var(--star-fg-3)]">
                  {t(
                    "这一态最矮，切到 error 时容器会平滑长高。",
                    "This is the shortest state; switching to error smoothly grows the container.",
                  )}
                </span>
              </div>
            ) : state === "success" ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--star-fg)]">
                    {t("构建完成", "Build complete")}
                  </span>
                  <Badge variant="success">{t("成功", "Success")}</Badge>
                </div>
                <p className="text-xs text-[var(--star-fg-2)]">
                  {t("耗时 42s，覆盖率 82%。", "Took 42s, coverage 82%.")}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--star-fg)]">
                    {t("构建失败", "Build failed")}
                  </span>
                  <Badge variant="danger">{t("失败", "Failed")}</Badge>
                </div>
                <p className="text-xs text-[var(--star-fg-2)]">
                  {t(
                    "第 128 行类型不匹配。修复后重试，或查看完整日志。",
                    "Type mismatch on line 128. Fix and retry, or view the full log.",
                  )}
                </p>
                <p className="text-xs text-[var(--star-fg-3)]">
                  {t(
                    "这一态最高，切回 loading 时容器会平滑收短。",
                    "This is the tallest state; switching back to loading smoothly shrinks the container.",
                  )}
                </p>
              </div>
            )}
          </SwapTransition>
        </div>

        <p className="text-xs text-[var(--star-fg-3)]">
          {t(
            "高度由组件自己处理，不需要任何开关。切换 loading → error 时注意下面这条锚线不动。",
            "Height is handled by the component itself with no switches needed. Watch the anchor line below stay put when switching loading → error.",
          )}
        </p>
        <div className="rounded-[var(--star-radius-sm)] border border-dashed border-[var(--star-border)] px-3 py-2 text-xs text-[var(--star-fg-3)]">
          {t("锚点：换内容时这段始终停在原位", "Anchor: this block stays in place whenever content changes")}
        </div>
      </div>

      {/* 四种用法，各自独立 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("三种用法（各自独立）", "Three usages (independent)")}
        </span>
        <div className="pg-demo-grid">
          {/* flip：布尔状态 */}
          <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--star-fg-2)]">
                {t("flip · 布尔状态", "flip · boolean state")}
              </span>
              <Button size="sm" variant="ghost" onClick={() => setEnabled((current) => !current)}>
                {enabled ? t("停用", "Disable") : t("启用", "Enable")}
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
                  {enabled ? t("已启用", "Enabled") : t("已停用", "Disabled")}
                </span>
              </SwapTransition>
            </div>
            <p className="text-xs text-[var(--star-fg-3)]">
              {t(
                "沿 X 轴翻转 90°，中间那一帧几乎看不清。",
                "Flips 90° along the X axis; the middle frame is barely visible.",
              )}
            </p>
          </div>

          {/* slide：步骤 */}
          <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <span className="text-xs font-medium text-[var(--star-fg-2)]">
              {t("slide · 步骤切换", "slide · step switching")}
            </span>
            <div className="grid h-16 place-items-center overflow-hidden rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)]">
              <SwapTransition value={step} variant="slide">
                <span className="text-base font-semibold text-[var(--star-fg)]">
                  {step + 1}. {steps[step]}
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
                {t("上一步", "Previous")}
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={step === steps.length - 1}
                onClick={() => setStep((current) => Math.min(steps.length - 1, current + 1))}
              >
                {t("下一步", "Next")}
              </Button>
            </div>
            <p className="text-xs text-[var(--star-fg-3)]">
              {t("旧步骤向上走、新步骤从下进，方向一致。", "The old step moves up and the new step enters from below, consistently.")}
            </p>
          </div>

          {/* fade：标签页 */}
          <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
            <span className="text-xs font-medium text-[var(--star-fg-2)]">
              {t("fade · 标签页", "fade · tabs")}
            </span>
            <div className="flex gap-1">
              {(["usage", "api"] as const).map((item) => (
                <Button
                  key={item}
                  size="sm"
                  variant={tab === item ? "primary" : "ghost"}
                  onClick={() => setTab(item)}
                >
                  {item === "usage" ? t("用法", "Usage") : "API"}
                </Button>
              ))}
            </div>
            <div className="min-h-16 rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-3">
              <SwapTransition value={tab} variant="fade">
                <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                  {tab === "usage"
                    ? t(
                        "把要切换的内容包进来，value 变化即触发过渡。适合标签页这类「位置固定、内容整体替换」的场景。",
                        "Wrap the content to switch; changing value triggers the transition. Suited to tabs where the position is fixed and the whole content is replaced.",
                      )
                    : t(
                        "value、variant、duration、animated、className。高度由组件自己处理，不需要开关。",
                        "value, variant, duration, animated, className. Height is handled by the component itself with no switches needed.",
                      )}
                </p>
              </SwapTransition>
            </div>
            <p className="text-xs text-[var(--star-fg-3)]">
              {t(
                "位置固定、内容整体替换时用它最自然。",
                "Most natural when the position is fixed and content is replaced as a whole.",
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

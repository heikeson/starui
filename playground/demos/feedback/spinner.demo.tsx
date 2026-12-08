import { Spinner } from "@heikeson/starui";

/** 转圈：3 种尺寸，及行内加载文案。 */
export function SpinnerDemo() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-5 text-[var(--star-fg-2)]">
        <Spinner size="sm" tone="primary" label="小号加载中" />
        <Spinner size="md" tone="muted" label="中号加载中" />
        <Spinner size="lg" label="大号加载中" />
        <Spinner size="md" tone="primary" label="正在同步" showLabel />
        <span className="text-xs text-[var(--star-fg-3)]">sm / md / lg × current / primary / muted</span>
      </div>

      <p className="flex items-center gap-2 text-sm text-[var(--star-fg-2)]">
        <Spinner size="sm" label="加载组件清单" />
        正在载入组件清单…
      </p>
    </div>
  );
}

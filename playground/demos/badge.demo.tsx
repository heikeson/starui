import { Badge } from "@heikeson/starui";

const VARIANTS = ["neutral", "primary", "success", "warning", "danger", "outline"] as const;

/** 徽标：6 种语义变体。 */
export function BadgeDemo() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        {VARIANTS.map((variant) => (
          <Badge key={variant} variant={variant}>
            {variant}
          </Badge>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--star-fg-2)]">
        <span>部署状态</span>
        <Badge variant="success">已上线</Badge>
        <Badge variant="warning">灰度中</Badge>
        <Badge variant="neutral">排队</Badge>
        <span className="text-xs text-[var(--star-fg-3)]">圆角走 --star-radius-full，可随令牌整体换肤</span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Badge count={8} variant="danger" />
        <Badge count={128} max={99} variant="primary" />
        <Badge dot variant="success" />
        {(["top-right", "top-left", "bottom-right", "bottom-left"] as const).map((position) => (
          <span
            key={position}
            className="relative inline-flex size-10 items-center justify-center rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface-2)] text-[10px] text-[var(--star-fg-3)]"
          >
            {position}
            <Badge count={3} position={position} variant="danger" />
          </span>
        ))}
      </div>
    </div>
  );
}

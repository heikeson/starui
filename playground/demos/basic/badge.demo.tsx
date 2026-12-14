import type { CSSProperties } from "react";
import { Badge } from "@heikeson/starui";
import { useI18n } from "../../i18n";

const VARIANTS = ["neutral", "primary", "success", "warning", "danger", "info", "outline"] as const;
const POSITIONS = ["top-left", "top-right", "bottom-left", "bottom-right"] as const;

/** 徽标：语义、数值与四角挂载三种典型用法。 */
export function BadgeDemo() {
  const { t } = useI18n();

  return (
    <div className="flex w-full max-w-4xl flex-col gap-4">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Semantic
            </p>
            <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
              {t("语义标签", "Semantic labels")}
            </h3>
          </div>
          <span className="text-[11px] text-[var(--star-fg-3)]">7 variants</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {VARIANTS.map((variant) => (
            <Badge key={variant} variant={variant} className="h-6 px-2.5">
              {variant}
            </Badge>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--star-border)] pt-4 text-sm text-[var(--star-fg-2)]">
          <span className="mr-1 text-xs text-[var(--star-fg-3)]">
            {t("部署状态", "Deploy status")}
          </span>
          <Badge variant="success">{t("已上线", "Live")}</Badge>
          <Badge variant="warning">{t("灰度中", "Canary")}</Badge>
          <Badge variant="info">{t("同步中", "Syncing")}</Badge>
          <Badge variant="neutral">{t("排队", "Queued")}</Badge>
        </div>
      </section>

      <div className="pg-demo-grid">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Counter
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("数值与圆点", "Counter & dot")}
          </h3>
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-[var(--star-fg-2)]">
                {t("单数未读", "Single unread")}
              </span>
              <Badge count={8} variant="danger" className="h-6 min-w-6 px-2" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-[var(--star-fg-2)]">
                {t("超过上限", "Over max")}
              </span>
              <Badge count={128} max={99} variant="primary" className="h-6 min-w-6 px-2" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-[var(--star-fg-2)]">
                {t("仅有更新", "Update only")}
              </span>
              <Badge dot variant="success" />
            </div>
          </div>
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Anchored
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("四角挂载", "Corner positions")}
          </h3>
          <div className="pg-demo-position-grid mt-5">
            {POSITIONS.map((position) => (
              <div key={position} className="flex flex-col items-center gap-2 p-1.5">
                <span
                  style={{ "--star-badge-ring": "var(--star-surface-2)" } as CSSProperties}
                  className="relative grid size-12 place-items-center rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] text-[var(--star-fg-3)]"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="size-5">
                    <path d="M6.5 9.5a5.5 5.5 0 0 1 11 0v3.2l1.3 2.3H5.2l1.3-2.3V9.5Z" />
                    <path d="M10 18h4" strokeLinecap="round" />
                  </svg>
                  <Badge count={3} position={position} variant="danger" />
                </span>
                <span className="text-[10px] tabular-nums text-[var(--star-fg-3)]">{position}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

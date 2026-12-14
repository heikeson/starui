import { IconButton } from "@heikeson/starui";
import { useI18n } from "../../i18n";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** 图标按钮：尺寸、外形、语义与提示的常见组合。 */
export function IconButtonDemo() {
  const { t } = useI18n();

  return (
    <div className="pg-demo-grid w-full max-w-4xl">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          Size
        </p>
        <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">30 / 38 / 44</h3>
        <div className="mt-5 flex flex-wrap items-end gap-3">
          {(["sm", "md", "lg"] as const).map((size) => (
            <div key={size} className="flex flex-col items-center gap-2">
              <IconButton
                size={size}
                label={t(`收藏（${size}）`, `Favorite (${size})`)}
                icon={
                  <svg viewBox="0 0 24 24" {...stroke}>
                    <path d="M12 4.8l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 10l5-.7L12 4.8Z" />
                  </svg>
                }
              />
              <span className="text-[10px] tabular-nums text-[var(--star-fg-3)]">{size}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          Shape
        </p>
        <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
          {t("方形与正圆", "Square & circle")}
        </h3>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <IconButton
            label={t("分享", "Share")}
            icon={
              <svg viewBox="0 0 24 24" {...stroke}>
                <path d="M12 15V4m0 0L8.5 7.5M12 4l3.5 3.5" />
                <path d="M5 13v6h14v-6" />
              </svg>
            }
          />
          <IconButton
            shape="circle"
            label={t("更多", "More")}
            icon={
              <svg viewBox="0 0 24 24" {...stroke}>
                <path d="M6 12h.01M12 12h.01M18 12h.01" strokeWidth={2.4} />
              </svg>
            }
          />
          <IconButton
            type="primary"
            shape="circle"
            label={t("新增", "Add")}
            icon={
              <svg viewBox="0 0 24 24" {...stroke}>
                <path d="M12 5v14M5 12h14" />
              </svg>
            }
          />
          <IconButton
            type="text"
            label={t("删除", "Delete")}
            danger
            icon={
              <svg viewBox="0 0 24 24" {...stroke}>
                <path d="M5 7h14M10 7V5h4v2M8 7l.8 12h6.4L16 7" />
              </svg>
            }
          />
        </div>
      </section>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)] [grid-column:1/-1]">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          States
        </p>
        <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
          {t(
            "提示、加载与禁用；只放图标时 label 会写进 aria-label",
            "Tooltip, loading & disabled; when icon-only, label is written to aria-label",
          )}
        </h3>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <IconButton
            label={t("同步", "Sync")}
            loading
            icon={<span />}
          />
          <IconButton
            label={t("停用", "Disable")}
            disabled
            icon={<svg viewBox="0 0 24 24" {...stroke}><path d="M12 5v7" /></svg>}
          />
          <IconButton
            label={t("查看详情", "View details")}
            tooltip={t("查看详情（⌘K）", "View details (⌘K)")}
            icon={
              <svg viewBox="0 0 24 24" {...stroke}>
                <circle cx="11" cy="11" r="6" />
                <path d="m16 16 4 4" />
              </svg>
            }
          />
          <IconButton
            size="lg"
            label={t("关闭提示", "Dismiss")}
            tooltip={false}
            icon={
              <svg viewBox="0 0 24 24" {...stroke}>
                <path d="m7 7 10 10M17 7 7 17" />
              </svg>
            }
          />
        </div>
      </section>
    </div>
  );
}

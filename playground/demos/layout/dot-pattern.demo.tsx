import { useState } from "react";
import { DotPattern, Switch } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 点阵背景：间距、色调、渐隐与呼吸光晕。 */
export function DotPatternDemo() {
  const { t } = useI18n();
  const [glow, setGlow] = useState(true);

  return (
    <div className="pg-demo-grid w-full max-w-4xl">
      <section className="relative overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-6 shadow-[var(--star-shadow-card)] [grid-column:1/-1]">
        <DotPattern glow={glow} tone="primary" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-sm">
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Hero
            </p>
            <h3 className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
              {t("点阵可以当背景，也可以当节奏", "Dots can be a backdrop, or a rhythm")}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--star-fg-2)]">
              {t(
                "SVG pattern 平铺，节点数与格子数量无关；光晕只动一层透明度，滚动时几乎不占帧。",
                "Tiled SVG pattern: the dot count is independent of cell count; the glow animates one opacity layer, so scrolling costs next to no frames.",
              )}
            </p>
          </div>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            {t("呼吸光晕", "Breathing glow")}
            <Switch
              checked={glow}
              onCheckedChange={setGlow}
              size="sm"
              aria-label={t("切换呼吸光晕", "Toggle breathing glow")}
            />
          </label>
        </div>
      </section>

      <section className="relative min-h-40 overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <DotPattern width={12} height={12} cr={0.9} tone="default" glow={false} />
        <div className="relative">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            12px grid
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("默认中性色", "Default neutral tone")}
          </h3>
        </div>
      </section>

      <section className="relative min-h-40 overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface-2)] p-5">
        <DotPattern width={22} height={22} cx={11} cy={11} cr={1.6} tone="muted" fade={false} />
        <div className="relative">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            22px grid
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("位移与不渐隐", "Offset, no fade")}
          </h3>
        </div>
      </section>
    </div>
  );
}

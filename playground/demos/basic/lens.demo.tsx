import { Lens } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 放大镜：指针跟随、键盘移动与固定位置三种形态。 */
function Poster() {
  const { t } = useI18n();

  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--star-surface-2)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,var(--star-primary-soft),transparent_58%),radial-gradient(circle_at_76%_78%,var(--star-warning-soft),transparent_52%)]" />
      <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(var(--star-fg-3)_1px,transparent_1px),linear-gradient(90deg,var(--star-fg-3)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="relative flex h-full flex-col justify-between p-6">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--star-fg-3)]">
            StarUI · 2026
          </span>
          <span className="rounded-[var(--star-radius-full)] border border-[var(--star-border-strong)] px-2 py-0.5 text-[10px] text-[var(--star-fg-2)]">
            No.05
          </span>
        </div>
        <div>
          <p className="text-[clamp(1.75rem,5vw,3rem)] font-semibold leading-none tracking-tight text-[var(--star-fg)]">
            {t("放大细节", "Zoom in on detail")}
          </p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "悬停移动指针，镜片会跟着放大同一块像素；键盘聚焦后用方向键也可以走。",
              "Hover to move the pointer and the lens magnifies the same pixels; focus with the keyboard and use the arrow keys.",
            )}
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-[var(--star-fg-3)]">
          <span className="size-1.5 rounded-full bg-[var(--star-primary)]" />
          tokens-only · light / dark
        </div>
      </div>
    </div>
  );
}

export function LensDemo() {
  const { t } = useI18n();

  return (
    <div className="pg-demo-grid w-full max-w-4xl">
      <section className="flex flex-col gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Follow
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("指针跟随 · 1.6×", "Pointer follow · 1.6×")}
          </h3>
        </div>
        <Lens
          ariaLabel={t("示例海报放大区域", "Sample poster zoom area")}
          lensSize={150}
          className="aspect-[16/10] w-full border border-[var(--star-border)]"
        >
          <Poster />
        </Lens>
      </section>

      <section className="flex flex-col gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Stronger
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("指针跟随 · 2.2×", "Pointer follow · 2.2×")}
          </h3>
        </div>
        <Lens
          ariaLabel={t("示例海报强放大区域", "Sample poster strong zoom area")}
          zoomFactor={2.2}
          lensSize={120}
          className="aspect-[16/10] w-full border border-[var(--star-border)]"
        >
          <Poster />
        </Lens>
      </section>

      <section className="flex flex-col gap-3 [grid-column:1/-1]">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Static
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("固定镜片：适合直接展示某一处细节", "Static lens: ideal for showcasing a specific detail")}
          </h3>
        </div>
        <Lens
          isStatic
          position={{ x: 96, y: 60 }}
          zoomFactor={2}
          lensSize={130}
          ariaLabel={t("固定位置放大的海报", "Poster zoomed at a fixed position")}
          className="aspect-[21/9] w-full border border-[var(--star-border)]"
        >
          <Poster />
        </Lens>
      </section>
    </div>
  );
}

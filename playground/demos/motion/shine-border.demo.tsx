import type { CSSProperties } from "react";
import { Button, ShineBorder } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 流光边框：沿边缘旋转的窄高光，边框常驻底色；可换色、改宽度与圆角、给内层换底。 */
export function ShineBorderDemo() {
  const { t } = useI18n();

  return (
    <div className="pg-demo-grid items-start">
      <ShineBorder>
        <div className="flex flex-col gap-2 p-5">
          <span className="text-sm font-semibold text-[var(--star-fg)]">
            {t("默认流光", "Default shine")}
          </span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "3 秒一圈，颜色取 --star-primary；1px 描边常驻底色，高光沿边扫过。",
              "One loop per 3s using --star-primary; a 1px border keeps the base color while the highlight sweeps along the edge.",
            )}
          </p>
        </div>
      </ShineBorder>

      <ShineBorder color="var(--star-warning)" duration={6} borderWidth={2}>
        <div className="flex flex-col gap-3 p-5">
          <span className="text-sm font-semibold text-[var(--star-fg)]">
            {t("慢速 · 2px", "Slow · 2px")}
          </span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t("用于强调或促销位。", "For emphasis or promotional spots.")}
          </p>
          <Button size="sm" className="self-start">
            {t("立即升级", "Upgrade now")}
          </Button>
        </div>
      </ShineBorder>

      <ShineBorder
        radius="16px"
        borderWidth={2}
        animated={false}
        style={{ "--star-shine-bg": "transparent" } as CSSProperties}
      >
        <div className="flex flex-col gap-2 p-5">
          <span className="text-sm font-semibold text-[var(--star-fg)]">
            {t("透明内层 · 静态", "Transparent inner · static")}
          </span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "关掉动画后高光停在右下；内层传 transparent 就能叠在图片或渐变上。",
              "With animation off the highlight rests at bottom right; a transparent inner layer lets it sit over images or gradients.",
            )}
          </p>
        </div>
      </ShineBorder>

      <ShineBorder variant="beam" color="var(--star-success)">
        <div className="flex flex-col gap-2 p-5">
          <span className="text-sm font-semibold text-[var(--star-fg)]">
            {t("beam 光带", "beam light band")}
          </span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "variant=\"beam\" 时改用线性光带，适合横向卡片。",
              "variant=\"beam\" switches to a linear light band, suited to horizontal cards.",
            )}
          </p>
        </div>
      </ShineBorder>
    </div>
  );
}

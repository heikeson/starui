import type { CSSProperties } from "react";
import { Button, ShineBorder } from "@heikeson/starui";

/** 流光边框：沿边缘旋转的窄高光，边框常驻底色；可换色、改宽度与圆角、给内层换底。 */
export function ShineBorderDemo() {
  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      <ShineBorder>
        <div className="flex flex-col gap-2 p-5">
          <span className="text-sm font-semibold text-[var(--star-fg)]">默认流光</span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            3 秒一圈，颜色取 --star-primary；1px 描边常驻底色，高光沿边扫过。
          </p>
        </div>
      </ShineBorder>

      <ShineBorder color="var(--star-warning)" duration={6} borderWidth={2}>
        <div className="flex flex-col gap-3 p-5">
          <span className="text-sm font-semibold text-[var(--star-fg)]">慢速 · 2px</span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">用于强调或促销位。</p>
          <Button size="sm" className="self-start">
            立即升级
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
          <span className="text-sm font-semibold text-[var(--star-fg)]">透明内层 · 静态</span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            关掉动画后高光停在右下；内层传 transparent 就能叠在图片或渐变上。
          </p>
        </div>
      </ShineBorder>

      <ShineBorder variant="beam" color="var(--star-success)">
        <div className="flex flex-col gap-2 p-5">
          <span className="text-sm font-semibold text-[var(--star-fg)]">beam 光带</span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            variant=&quot;beam&quot; 时改用线性光带，适合横向卡片。
          </p>
        </div>
      </ShineBorder>
    </div>
  );
}

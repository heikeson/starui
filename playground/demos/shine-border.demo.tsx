import { Button, ShineBorder } from "@heikeson/starui";

/** 流光边框：沿边缘旋转的光带，可换色与时长。 */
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
    </div>
  );
}

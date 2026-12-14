import { Avatar, Badge, Button, CardContent, TiltCard } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 3D 倾斜：指针在卡片上移动时按偏移量倾斜并叠高光。 */
export function TiltCardDemo() {
  const { t } = useI18n();

  return (
    <div className="pg-demo-grid">
      <TiltCard>
        <CardContent className="flex flex-col gap-3 p-5">
          <div className="flex items-center gap-3">
            <Avatar alt={t("星野", "Hoshino")} size="large" />
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-[var(--star-fg)]">
                {t("星野的博客", "Hoshino's blog")}
              </span>
              <span className="text-xs text-[var(--star-fg-3)]">3D Tilt Card</span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "指针移动时做 rotateX / rotateY，移出回正；系统开启「减弱动效」时保持静止。",
              "Rotates on rotateX / rotateY as the pointer moves and returns to rest on leave; stays still when the system requests reduced motion.",
            )}
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="primary">{t("默认 10°", "Default 10°")}</Badge>
            <Button size="sm" variant="outline">
              {t("关注", "Follow")}
            </Button>
          </div>
        </CardContent>
      </TiltCard>

      <TiltCard maxTilt={18} scale={1.05} glare={false}>
        <CardContent className="flex h-full flex-col justify-between gap-3 p-5">
          <span className="text-xs text-[var(--star-fg-3)]">
            {t("maxTilt 18 · scale 1.05 · 无高光", "maxTilt 18 · scale 1.05 · no glare")}
          </span>
          <p className="text-2xl font-semibold tabular-nums text-[var(--star-fg)]">1,284</p>
          <span className="text-xs text-[var(--star-fg-2)]">{t("本月构建次数", "Builds this month")}</span>
        </CardContent>
      </TiltCard>

      <TiltCard glareIntensity="subtle">
        <CardContent className="p-5 text-sm text-[var(--star-fg-2)]">
          glareIntensity=&quot;subtle&quot;
        </CardContent>
      </TiltCard>
      <TiltCard glareIntensity="strong">
        <CardContent className="p-5 text-sm text-[var(--star-fg-2)]">
          glareIntensity=&quot;strong&quot;
        </CardContent>
      </TiltCard>
    </div>
  );
}

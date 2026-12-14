import { ShimmerText } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 流光文字：默认 2.4s 扫一次，可换高光色与速度；关掉动画即普通文字。 */
export function ShimmerTextDemo() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-3">
      <ShimmerText className="text-lg">{t("正在生成组件…", "Generating components…")}</ShimmerText>
      <ShimmerText duration={1.4} className="text-lg">
        {t("更快的流光", "Faster shimmer")}
      </ShimmerText>
      <ShimmerText duration={3.2} highlight="var(--star-danger)" className="text-lg">
        {t("自定义高光色", "Custom highlight color")}
      </ShimmerText>
      <ShimmerText variant="glow" direction="right" className="text-lg">
        {t("glow · 反向", "glow · reverse")}
      </ShimmerText>
      <ShimmerText animated={false} className="text-lg">
        {t("关闭动画后就是普通文字", "Plain text when animation is off")}
      </ShimmerText>
    </div>
  );
}

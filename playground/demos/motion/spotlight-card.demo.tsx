import { Badge, CardContent, SpotlightCard } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 聚光卡片：指针经过处亮起径向光斑。 */
export function SpotlightCardDemo() {
  const { t } = useI18n();
  const items = [
    {
      title: t("聚光跟随", "Spotlight follows"),
      desc: t("指针位置写入两个 CSS 变量，光斑跟手移动，不触发重排。", "Pointer position is written to two CSS variables, moving the spot with the cursor without triggering reflow."),
      intensity: "subtle" as const,
    },
    {
      title: t("移出淡出", "Fade on leave"),
      desc: t("离开卡片后光斑在 320ms 内淡出，不残留。", "After leaving the card the spot fades out within 320ms and leaves no residue."),
      intensity: "medium" as const,
    },
    {
      title: t("换色", "Recolor"),
      desc: t("color 传任意 CSS 颜色，默认走 --star-primary。", "Pass any CSS color to color; defaults to --star-primary."),
      intensity: "strong" as const,
    },
  ];

  return (
    <div className="pg-demo-grid-sm">
      {items.map((item) => (
        <SpotlightCard
          key={item.title}
          intensity={item.intensity}
          color={item.intensity === "strong" ? "var(--star-warning)" : undefined}
          radius={item.intensity === "strong" ? 220 : undefined}
        >
          <CardContent className="flex flex-col gap-2 p-5">
            <Badge variant="neutral" className="self-start">
              Spotlight
            </Badge>
            <span className="text-sm font-semibold text-[var(--star-fg)]">{item.title}</span>
            <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">{item.desc}</p>
          </CardContent>
        </SpotlightCard>
      ))}
    </div>
  );
}

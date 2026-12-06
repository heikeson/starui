import { Badge, CardContent, SpotlightCard } from "@heikeson/starui";

const ITEMS = [
  { title: "聚光跟随", desc: "指针位置写入两个 CSS 变量，光斑跟手移动，不触发重排。", intensity: "subtle" as const },
  { title: "移出淡出", desc: "离开卡片后光斑在 320ms 内淡出，不残留。", intensity: "medium" as const },
  { title: "换色", desc: "color 传任意 CSS 颜色，默认走 --star-primary。", intensity: "strong" as const },
];

/** 聚光卡片：指针经过处亮起径向光斑。 */
export function SpotlightCardDemo() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {ITEMS.map((item) => (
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

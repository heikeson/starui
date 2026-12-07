import { AspectRatio, Badge } from "@heikeson/starui";

const RATIOS = [
  { ratio: 16 / 9, label: "16 / 9", note: "视频封面", className: "sm:col-span-2" },
  { ratio: 4 / 5, label: "4 / 5", note: "竖版海报", className: "" },
  { ratio: 1, label: "1 / 1", note: "方形缩略图", className: "" },
  { ratio: "21 / 9", label: "21 / 9", note: "超宽横幅", className: "sm:col-span-2" },
] as const;

/** 宽高比容器：比例、圆角、高度约束和非裁切模式。 */
export function AspectRatioDemo() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      {RATIOS.map((item, index) => (
        <div
          key={String(item.ratio)}
          className={`rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-2 ${item.className}`}
        >
          <AspectRatio
            ratio={item.ratio}
            radius="md"
            maxHeight={index === 0 ? "17rem" : undefined}
            className="bg-[linear-gradient(135deg,var(--star-primary-soft),var(--star-surface-2))]"
          >
            <div className="absolute inset-0 grid place-items-center p-4">
              <div className="text-center">
                <p className="font-mono text-lg font-semibold text-[var(--star-primary)]">
                  {item.label}
                </p>
                <p className="mt-1 text-[10px] text-[var(--star-fg-3)]">{item.note}</p>
              </div>
            </div>
            <Badge variant="neutral" className="absolute left-2 top-2">
              ratio
            </Badge>
          </AspectRatio>
        </div>
      ))}
    </div>
  );
}

import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Ornament } from "@heikeson/starui";
import { useI18n } from "../../i18n";

const KINDS = [
  "tape",
  "pin",
  "staple",
  "scribble",
  "circle",
  "burst",
  "halftone",
  "speed",
  "sparkle",
  "glint",
  "blob",
  "grid",
  "stamp",
  "torn",
  "dots",
] as const;

/** 装饰层：15 种 SVG 形态，配合材质包贴边使用。 */
export function OrnamentDemo() {
  const { t } = useI18n();

  return (
    <div className="flex w-full max-w-4xl flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="relative">
          <Ornament kind="tape" placement="top" size="lg" className="text-[var(--star-warning)]" />
          <Ornament kind="sparkle" placement="bottom-right" color="var(--star-primary)" animated />
          <CardHeader>
            <CardTitle>{t("贴边装饰", "Edge ornaments")}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            {t("卡片加", "Add ")}
            <code className="font-mono text-xs">relative</code>
            {t(
              "，再挂任意装饰；样式包可覆盖颜色、旋转与显隐。",
              " to the card, then attach any ornament; style packs can override color, rotation and visibility.",
            )}
          </CardContent>
        </Card>

        <Card className="relative overflow-visible">
          <Ornament kind="stamp" placement="top-right" size="lg" className="text-[var(--star-danger)]" />
          <Ornament kind="scribble" placement="bottom-left" className="text-[var(--star-info)]" />
          <CardHeader>
            <CardTitle>{t("可与材质包联动", "Pairs with style packs")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Badge>tape</Badge>
            <Badge variant="success">sparkle</Badge>
            <Button size="sm" variant="outline">
              stamp
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="relative">
        <CardHeader>
          <CardTitle>{t("15 种形态", "15 shapes")}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          {KINDS.map((kind) => (
            <div
              key={kind}
              className="relative grid size-16 place-items-center rounded-[var(--star-radius-md)] border border-dashed border-[var(--star-border)] bg-[var(--star-surface-2)]"
            >
              <Ornament kind={kind} placement="center" className="text-[var(--star-fg-2)]" />
              <span className="absolute bottom-1 text-[9px] text-[var(--star-fg-3)]">{kind}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

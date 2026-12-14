import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Progress,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 卡片：三种外观 + 可点击态，内边距走 --star-card-pad。 */
export function CardDemo() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-4">
      <div className="pg-demo-grid">
        <Card>
          <CardHeader>
            <CardTitle>{t("默认", "Default")}</CardTitle>
            <CardDescription>{t("描边 + 阴影", "Border + shadow")}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            variant="default"
          </CardContent>
        </Card>

        <Card variant="outline">
          <CardHeader>
            <CardTitle>{t("描边", "Outline")}</CardTitle>
            <CardDescription>{t("只有边框，无底色", "Border only, no fill")}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            variant="outline"
          </CardContent>
        </Card>

        <Card variant="ghost">
          <CardHeader>
            <CardTitle>{t("幽灵", "Ghost")}</CardTitle>
            <CardDescription>{t("灰底无边框", "Muted fill, no border")}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            variant="ghost"
          </CardContent>
        </Card>
      </div>

      <div className="pg-demo-grid">
        <Card radius="sm">
          <CardHeader>
            <CardTitle>{t("小圆角", "Small radius")}</CardTitle>
            <CardDescription>radius=&quot;sm&quot;</CardDescription>
          </CardHeader>
        </Card>
        <Card radius="24px">
          <CardHeader>
            <CardTitle>{t("自定义圆角", "Custom radius")}</CardTitle>
            <CardDescription>radius=&quot;24px&quot;</CardDescription>
          </CardHeader>
        </Card>
      </div>

      <div className="pg-demo-grid">
        <Card surface="sketch">
          <CardHeader>
            <CardTitle>{t("手绘卡片", "Sketch card")}</CardTitle>
            <CardDescription>
              surface=&quot;sketch&quot; · {t("只作用于这张卡", "this card only")}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            {t(
              "纸面点阵、墨线描边与偏移投影，内部控件一起继承。",
              "Paper dots, ink borders and offset shadows, inherited by the controls inside.",
            )}
          </CardContent>
          <CardFooter>
            <Button size="sm" type="default">
              {t("墨线按钮", "Ink button")}
            </Button>
          </CardFooter>
        </Card>
        <Card surface="tech">
          <CardHeader>
            <CardTitle>{t("科技卡片", "Tech card")}</CardTitle>
            <CardDescription>
              surface=&quot;tech&quot; · {t("单卡覆盖", "single-card override")}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            {t(
              "细网格、四角标记与缓慢扫描线，适合面板型信息块。",
              "Fine grid, corner marks and a slow scan line, suited to panel-style info blocks.",
            )}
          </CardContent>
          <CardFooter>
            <Button size="sm" type="default">
              {t("角标按钮", "Corner-mark button")}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="pg-demo-grid">
        <Card variant="dashed">
          <CardContent className="py-8 text-center text-sm text-[var(--star-fg-3)]">
            variant=&quot;dashed&quot; · {t("空态占位", "empty placeholder")}
          </CardContent>
        </Card>
        <Card flush>
          <div className="h-20 bg-[var(--star-primary-soft)]" />
          <CardContent className="px-5 pb-5 pt-3 text-sm text-[var(--star-fg-2)]">
            {t("flush · 通栏封面不留内边距", "flush · full-bleed cover, no padding")}
          </CardContent>
        </Card>
      </div>

      <div className="pg-demo-grid">
        <Card interactive tabIndex={0}>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>{t("可点击态", "Interactive")}</CardTitle>
              <Badge variant="primary">interactive</Badge>
            </div>
            <CardDescription>
              {t(
                "悬停上浮并加深阴影，键盘聚焦带焦点环。",
                "Lifts on hover with a deeper shadow; keyboard focus shows a focus ring.",
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-2xl font-semibold tabular-nums">
              1,284
              <span className="ml-1 text-xs font-normal text-[var(--star-fg-3)]">
                {t("/ 2,000 次", "/ 2,000 runs")}
              </span>
            </p>
            <Progress value={64} label={t("构建用量", "Build usage")} />
          </CardContent>
          <CardFooter>
            <Button size="sm">{t("升级额度", "Upgrade quota")}</Button>
            <Button size="sm" variant="ghost">
              {t("查看明细", "View details")}
            </Button>
          </CardFooter>
        </Card>

        <Card className="[--star-card-pad:0.75rem]">
          <CardHeader>
            <CardTitle>{t("紧凑内边距", "Compact padding")}</CardTitle>
            <CardDescription>
              {t("局部覆盖 --star-card-pad 即可。", "Just override --star-card-pad locally.")}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            className=&quot;[--star-card-pad:0.75rem]&quot;
          </CardContent>
        </Card>
      </div>

      <div className="pg-demo-grid">
        <Card
          size="sm"
          tone="primary"
          header={<CardTitle>{t("header 槽位", "header slot")}</CardTitle>}
          extra={<Badge variant="primary">extra</Badge>}
          footer={<Button size="sm">{t("操作", "Action")}</Button>}
        >
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            size=sm · tone=primary
          </CardContent>
        </Card>
        <Card
          size="lg"
          tone="success"
          header={<CardTitle>{t("大号内边距", "Large padding")}</CardTitle>}
        >
          <CardContent className="text-sm text-[var(--star-fg-2)]">size=lg</CardContent>
        </Card>
        <Card loading header={<CardTitle>{t("加载态", "Loading state")}</CardTitle>}>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            {t("内容降低透明度并叠转圈", "Content fades and a spinner overlays it")}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

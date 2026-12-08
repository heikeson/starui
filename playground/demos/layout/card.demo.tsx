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

/** 卡片：三种外观 + 可点击态，内边距走 --star-card-pad。 */
export function CardDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="pg-demo-grid">
        <Card>
          <CardHeader>
            <CardTitle>默认</CardTitle>
            <CardDescription>描边 + 阴影</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            variant="default"
          </CardContent>
        </Card>

        <Card variant="outline">
          <CardHeader>
            <CardTitle>描边</CardTitle>
            <CardDescription>只有边框，无底色</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            variant="outline"
          </CardContent>
        </Card>

        <Card variant="ghost">
          <CardHeader>
            <CardTitle>幽灵</CardTitle>
            <CardDescription>灰底无边框</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            variant="ghost"
          </CardContent>
        </Card>
      </div>

      <div className="pg-demo-grid">
        <Card radius="sm">
          <CardHeader>
            <CardTitle>小圆角</CardTitle>
            <CardDescription>radius=&quot;sm&quot;</CardDescription>
          </CardHeader>
        </Card>
        <Card radius="24px">
          <CardHeader>
            <CardTitle>自定义圆角</CardTitle>
            <CardDescription>radius=&quot;24px&quot;</CardDescription>
          </CardHeader>
        </Card>
      </div>

      <div className="pg-demo-grid">
        <Card surface="sketch">
          <CardHeader>
            <CardTitle>手绘卡片</CardTitle>
            <CardDescription>surface=&quot;sketch&quot; · 只作用于这张卡</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            纸面点阵、墨线描边与偏移投影，内部控件一起继承。
          </CardContent>
          <CardFooter>
            <Button size="sm" type="default">
              墨线按钮
            </Button>
          </CardFooter>
        </Card>
        <Card surface="tech">
          <CardHeader>
            <CardTitle>科技卡片</CardTitle>
            <CardDescription>surface=&quot;tech&quot; · 单卡覆盖</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            细网格、四角标记与缓慢扫描线，适合面板型信息块。
          </CardContent>
          <CardFooter>
            <Button size="sm" type="default">
              角标按钮
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="pg-demo-grid">
        <Card variant="dashed">
          <CardContent className="py-8 text-center text-sm text-[var(--star-fg-3)]">
            variant=&quot;dashed&quot; · 空态占位
          </CardContent>
        </Card>
        <Card flush>
          <div className="h-20 bg-[var(--star-primary-soft)]" />
          <CardContent className="px-5 pb-5 pt-3 text-sm text-[var(--star-fg-2)]">
            flush · 通栏封面不留内边距
          </CardContent>
        </Card>
      </div>

      <div className="pg-demo-grid">
        <Card interactive tabIndex={0}>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>可点击态</CardTitle>
              <Badge variant="primary">interactive</Badge>
            </div>
            <CardDescription>悬停上浮并加深阴影，键盘聚焦带焦点环。</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-2xl font-semibold tabular-nums">
              1,284
              <span className="ml-1 text-xs font-normal text-[var(--star-fg-3)]">/ 2,000 次</span>
            </p>
            <Progress value={64} label="构建用量" />
          </CardContent>
          <CardFooter>
            <Button size="sm">升级额度</Button>
            <Button size="sm" variant="ghost">
              查看明细
            </Button>
          </CardFooter>
        </Card>

        <Card className="[--star-card-pad:0.75rem]">
          <CardHeader>
            <CardTitle>紧凑内边距</CardTitle>
            <CardDescription>局部覆盖 --star-card-pad 即可。</CardDescription>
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
          header={<CardTitle>header 槽位</CardTitle>}
          extra={<Badge variant="primary">extra</Badge>}
          footer={<Button size="sm">操作</Button>}
        >
          <CardContent className="text-sm text-[var(--star-fg-2)]">
            size=sm · tone=primary
          </CardContent>
        </Card>
        <Card size="lg" tone="success" header={<CardTitle>大号内边距</CardTitle>}>
          <CardContent className="text-sm text-[var(--star-fg-2)]">size=lg</CardContent>
        </Card>
        <Card loading header={<CardTitle>加载态</CardTitle>}>
          <CardContent className="text-sm text-[var(--star-fg-2)]">内容降低透明度并叠转圈</CardContent>
        </Card>
      </div>
    </div>
  );
}

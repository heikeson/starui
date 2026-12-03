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

/** 卡片：Header / Content / Footer 组合。 */
export function CardDemo() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <Card className="flex-1">
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <CardTitle>本月构建用量</CardTitle>
            <Badge variant="primary">Pro</Badge>
          </div>
          <CardDescription>统计窗口为最近 30 天。</CardDescription>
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

      <Card className="flex-1">
        <CardHeader>
          <CardTitle>最近一次发布</CardTitle>
          <CardDescription>v0.1.0 · 2026-12-03</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 text-sm text-[var(--star-fg-2)]">
          <span>产物：ESM + CJS + 类型声明 + styles.css</span>
          <span>体积：小于 20 kB（gzip 后）</span>
        </CardContent>
        <CardFooter>
          <Button size="sm" variant="outline">
            复制发布命令
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

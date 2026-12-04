import { Badge, Button, Card, CardContent, CardHeader, CardTitle, ThemeProvider } from "@heikeson/starui";

/** 配色自定义：在子树根节点覆盖 --star-* 令牌，作用域内所有组件跟着换色。 */
export function ThemeProviderDemo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <ThemeProvider
        tokens={{
          primary: "#7c3aed",
          "primary-hover": "#6d28d9",
          "primary-fg": "#ffffff",
          "primary-soft": "#f3e8ff",
          ring: "rgb(124 58 237 / 0.35)",
        }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>紫色主题</CardTitle>
              <Badge variant="primary">tokens</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm text-[var(--star-fg-2)]">
            <p>只写变量，不改组件类名：按钮、徽标、焦点环一起变色。</p>
            <div className="flex gap-2">
              <Button size="sm">主要操作</Button>
              <Button size="sm" variant="outline">
                次要
              </Button>
            </div>
          </CardContent>
        </Card>
      </ThemeProvider>

      <ThemeProvider
        colorScheme="dark"
        tokens={{ primary: "#f59e0b", "primary-hover": "#fbbf24", "primary-fg": "#1c1917" }}
        darkTokens={{ primary: "#fbbf24", "primary-fg": "#1c1917", bg: "#0c0a09" }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>暗色 + 琥珀</CardTitle>
              <Badge variant="primary">colorScheme</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm text-[var(--star-fg-2)]">
            <p>colorScheme=&quot;dark&quot; 加 .dark 类；darkTokens 只在暗色作用域生效。</p>
            <div className="flex gap-2">
              <Button size="sm">主要操作</Button>
              <Button size="sm" variant="secondary">
                次要
              </Button>
            </div>
          </CardContent>
        </Card>
      </ThemeProvider>
    </div>
  );
}

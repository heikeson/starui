import { Card, Grid, ICON_NAMES, Icon, Stack, Tag } from "@heikeson/starui";

/** 图标：32 个内置 SVG 字形，也支持自定义路径、尺寸、语气与旋转。 */
export function IconDemo() {
  return (
    <Stack direction="column" gap="lg">
      <Stack align="center" gap="sm" wrap>
        <Tag color="primary">32 个内置 SVG</Tag>
        <Tag color="slate">支持自定义路径</Tag>
      </Stack>

      <Grid minColumnWidth="6.25rem" gap="var(--star-space-3)">
        {ICON_NAMES.map((name) => (
          <Card key={name} variant="outline" size="sm" className="min-w-0">
            <Stack direction="column" align="center" gap="sm">
              <Icon name={name} size={20} />
              <span className="max-w-full truncate text-center font-mono text-[10px] text-[var(--star-fg-2)]">
                {name}
              </span>
            </Stack>
          </Card>
        ))}
      </Grid>

      <Card variant="muted" size="sm">
        <Stack align="center" gap="lg" wrap>
          {[14, 16, 18, 20, 24].map((size) => (
            <Icon key={size} name="sparkles" size={size as 14 | 16 | 18 | 20 | 24} />
          ))}
          <Icon name="heart" tone="primary" strokeWidth={1.5} />
          <Icon name="activity" tone="muted" strokeWidth={1.8} />
          <Icon name="alert" tone="danger" strokeWidth={2} />
          <Icon name="activity" label="加载中" spin />
          <Icon label="自定义加号"><path d="M12 3v18M3 12h18" /></Icon>
        </Stack>
      </Card>
    </Stack>
  );
}

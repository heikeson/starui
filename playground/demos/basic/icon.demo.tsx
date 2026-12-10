import {
  Card,
  defineIconPack,
  Grid,
  ICON_NAMES,
  Icon,
  IconPackProvider,
  Stack,
  Tag,
} from "@heikeson/starui";

const demoIconPack = defineIconPack({
  id: "demo-brand",
  icons: {
    logo: {
      paths: [
        { d: "M12 2 22 20H2L12 2Z" },
        { d: "M12 8v5m0 3h.01", strokeWidth: 2.4 },
      ],
    },
  },
});

/** 图标：32 个内置 SVG 字形、自定义图标包，以及随材质切换的字形与描边。 */
export function IconDemo() {
  return (
    <IconPackProvider packs={[demoIconPack]}>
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
        <Card variant="outline" size="sm">
          <Stack align="center" gap="md" wrap>
            <Tag color="primary">自定义图标包</Tag>
            <Icon name="demo-brand:logo" size={24} label="演示品牌标记" />
            <span className="text-xs text-[var(--star-fg-2)]">
              当前材质包会为整套字形切换描边表现。
            </span>
          </Stack>
        </Card>
      </Stack>
    </IconPackProvider>
  );
}

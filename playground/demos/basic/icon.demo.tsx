import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  defineIconPack,
  Grid,
  ICON_NAMES,
  Icon,
  IconPackProvider,
  Stack,
  Tag,
  ThemeProvider,
  useStylePacks,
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
    orbit: {
      paths: [
        { d: "M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0" },
        { d: "M4 12c0-3 3.6-5.5 8-5.5s8 2.5 8 5.5-3.6 5.5-8 5.5S4 15 4 12Z" },
      ],
    },
  },
});

const iconSizes = [14, 16, 18, 20, 24] as const;
const iconTones = ["current", "primary", "muted", "info", "danger"] as const;
const strokeWidths = [1.5, 1.8, 2] as const;

/** 图标实验室：浏览内置字形，比较规格、自定义字形与材质图标表现。 */
export function IconDemo() {
  const { packs } = useStylePacks();

  return (
    <IconPackProvider packs={[demoIconPack]}>
      <Stack direction="column" gap="md">
          <Card variant="outline" size="sm">
            <CardHeader>
              <Stack align="center" justify="between" gap="sm" wrap>
                <div>
                  <CardTitle>图标目录</CardTitle>
                  <p className="mt-1 text-xs text-[var(--star-fg-2)]">
                    浏览所有内置 SVG 字形；尺寸随容器宽度自适应。
                  </p>
                </div>
                <Tag color="primary">{ICON_NAMES.length} 个字形</Tag>
              </Stack>
            </CardHeader>
            <CardContent>
              <Grid minColumnWidth="5.25rem" gap="var(--star-space-2)">
                {ICON_NAMES.map((name) => (
                  <Card key={name} variant="muted" size="sm" className="min-w-0">
                    <Stack direction="column" align="center" gap="xs">
                      <Icon name={name} size={20} />
                      <span className="max-w-full truncate text-center font-mono text-[10px] text-[var(--star-fg-2)]">
                        {name}
                      </span>
                    </Stack>
                  </Card>
                ))}
              </Grid>
            </CardContent>
          </Card>

          <div className="pg-demo-specs-container">
            <div className="pg-demo-grid-four">
              <Card variant="outline" size="sm">
                <CardHeader>
                  <CardTitle>尺寸、色调与描边</CardTitle>
                  <p className="text-xs text-[var(--star-fg-2)]">并排对照 Icon 的基础规格。</p>
                </CardHeader>
                <CardContent>
                  <Stack direction="column" gap="md">
                    <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                      {iconSizes.map((size) => (
                        <Stack key={size} direction="column" align="center" gap="xs">
                          <Icon name="sparkles" size={size} />
                          <span className="font-mono text-[10px] text-[var(--star-fg-3)]">
                            {size}px
                          </span>
                        </Stack>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      {iconTones.map((tone) => (
                        <Stack key={tone} direction="column" align="center" gap="xs">
                          <Icon name="heart" size={18} tone={tone} />
                          <span className="font-mono text-[10px] text-[var(--star-fg-3)]">
                            {tone}
                          </span>
                        </Stack>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                      {strokeWidths.map((strokeWidth) => (
                        <Stack key={strokeWidth} direction="column" align="center" gap="xs">
                          <Icon name="settings" size={20} strokeWidth={strokeWidth} />
                          <span className="font-mono text-[10px] text-[var(--star-fg-3)]">
                            {strokeWidth}
                          </span>
                        </Stack>
                      ))}
                      <Tag color="slate">描边宽度</Tag>
                    </div>
                  </Stack>
                </CardContent>
              </Card>

              <Card variant="outline" size="sm">
                <CardHeader>
                  <CardTitle>动画状态</CardTitle>
                  <p className="text-xs text-[var(--star-fg-2)]">旋转与静态状态并排对照。</p>
                </CardHeader>
                <CardContent>
                  <Stack align="center" gap="lg" wrap>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon name="activity" size={24} spin />
                      <Tag color="primary">spin</Tag>
                    </Stack>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon name="activity" size={24} />
                      <Tag color="slate">静态</Tag>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>

              <Card variant="outline" size="sm">
                <CardHeader>
                  <CardTitle>自定义 SVG</CardTitle>
                  <p className="text-xs text-[var(--star-fg-2)]">路径与组合图形直接传给 Icon。</p>
                </CardHeader>
                <CardContent>
                  <Stack align="center" gap="lg" wrap>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon size={24} label="自定义加号">
                        <path d="M12 3v18M3 12h18" />
                      </Icon>
                      <span className="text-[10px] text-[var(--star-fg-3)]">路径</span>
                    </Stack>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon size={24} label="自定义徽章">
                        <path d="M12 2.8 15 9l6.8 1-4.9 4.8 1.2 6.7-6.1-3.2-6.1 3.2 1.2-6.7-4.9-4.8L9 9l3-6.2Z" />
                        <circle cx="12" cy="12" r="2.2" />
                      </Icon>
                      <span className="text-[10px] text-[var(--star-fg-3)]">组合</span>
                    </Stack>
                  </Stack>
                  <p className="mt-4 text-xs leading-relaxed text-[var(--star-fg-2)]">
                    只提供 SVG 子节点，不需要另造一套图标组件。
                  </p>
                </CardContent>
              </Card>

              <Card variant="outline" size="sm">
                <CardHeader>
                  <CardTitle>自定义 Icon Pack</CardTitle>
                  <p className="text-xs text-[var(--star-fg-2)]">
                    注册后通过 pack:name 读取字形。
                  </p>
                </CardHeader>
                <CardContent>
                  <Stack align="center" gap="lg" wrap>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon name="demo-brand:logo" size={24} label="演示品牌标记" />
                      <span className="font-mono text-[10px] text-[var(--star-fg-3)]">logo</span>
                    </Stack>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon name="demo-brand:orbit" size={24} label="演示轨道图标" />
                      <span className="font-mono text-[10px] text-[var(--star-fg-3)]">orbit</span>
                    </Stack>
                    <Tag color="primary">demo-brand</Tag>
                  </Stack>
                </CardContent>
              </Card>
            </div>
          </div>

          <Card variant="outline" size="sm">
            <CardHeader>
              <Stack align="center" justify="between" gap="sm" wrap>
                <div>
                  <CardTitle>材质图标</CardTitle>
                  <p className="mt-1 text-xs text-[var(--star-fg-2)]">
                    每套内置材质都为全部字形提供专属图形，并在之上叠加
                    data-star-icon-style 与材质 CSS 钩子控制描边、连接和滤镜。
                  </p>
                </div>
                <Tag color="primary">
                  {packs.length} × {ICON_NAMES.length} 字形
                </Tag>
              </Stack>
            </CardHeader>
            <CardContent>
              <Grid minColumnWidth="8.5rem" gap="var(--star-space-2)">
                {packs.map((pack) => (
                  <Card key={pack.id} variant="muted" size="sm" className="min-w-0">
                    <Stack align="center" gap="sm">
                      <ThemeProvider surface={pack.id} className="contents">
                        <Stack direction="row" align="center" gap="xs">
                          <Icon name="activity" size={20} className="size-7 [&>svg]:size-7" />
                          <Icon
                            name="sparkles"
                            size={24}
                            className="size-9 [&>svg]:size-9"
                          />
                          <Icon name="heart" size={20} className="size-7 [&>svg]:size-7" />
                        </Stack>
                      </ThemeProvider>
                      <Stack direction="column" gap="none" className="min-w-0">
                        <span className="truncate text-xs font-medium text-[var(--star-fg)]">
                          {pack.label}
                        </span>
                        <span className="truncate font-mono text-[10px] text-[var(--star-fg-3)]">
                          {pack.id}
                        </span>
                        <span className="truncate font-mono text-[10px] text-[var(--star-fg-3)]">
                          {pack.iconStyle}
                        </span>
                      </Stack>
                    </Stack>
                  </Card>
                ))}
              </Grid>
            </CardContent>
          </Card>
      </Stack>
    </IconPackProvider>
  );
}

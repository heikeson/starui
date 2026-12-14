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
  useStylePacks,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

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
const PACK_LABEL_EN: Record<string, string> = {
  brutal: "Neo Brutalist",
  cel: "Cel-shaded",
  clay: "Claymorphism",
  comic: "Comic",
  geometric: "Geometric Bold",
  "liquid-glass": "Liquid Glass",
  macos: "macOS Frosted",
  neumorphic: "Neumorphic",
  notion: "Notion",
  organic: "Organic",
  pixel: "Pixel Art",
  plain: "Plain",
  tech: "Tech",
  sketch: "Hand-drawn Sketch",
  vintage: "Vintage",
};

/** 图标实验室：浏览内置字形，比较规格、自定义字形与材质图标表现。 */
export function IconDemo() {
  const { packs } = useStylePacks();
  const { t, isEn } = useI18n();

  return (
    <IconPackProvider packs={[demoIconPack]}>
      <Stack direction="column" gap="md">
          <Card variant="outline" size="sm">
            <CardHeader>
              <Stack align="center" justify="between" gap="sm" wrap>
                <div>
                  <CardTitle>{t("图标目录", "Icon catalog")}</CardTitle>
                  <p className="mt-1 text-xs text-[var(--star-fg-2)]">
                    {t(
                      "浏览所有内置 SVG 字形；尺寸随容器宽度自适应。",
                      "Browse all built-in SVG glyphs; sizes adapt to the container width.",
                    )}
                  </p>
                </div>
                <Tag color="primary">
                  {t(`${ICON_NAMES.length} 个字形`, `${ICON_NAMES.length} glyphs`)}
                </Tag>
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
                  <CardTitle>{t("尺寸、色调与描边", "Size, tone & stroke")}</CardTitle>
                  <p className="text-xs text-[var(--star-fg-2)]">
                    {t("并排对照 Icon 的基础规格。", "Compare the basic Icon specs side by side.")}
                  </p>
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
                      <Tag color="slate">{t("描边宽度", "Stroke width")}</Tag>
                    </div>
                  </Stack>
                </CardContent>
              </Card>

              <Card variant="outline" size="sm">
                <CardHeader>
                  <CardTitle>{t("动画状态", "Animation states")}</CardTitle>
                  <p className="text-xs text-[var(--star-fg-2)]">
                    {t("旋转与静态状态并排对照。", "Compare spinning and static states side by side.")}
                  </p>
                </CardHeader>
                <CardContent>
                  <Stack align="center" gap="lg" wrap>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon name="activity" size={24} spin />
                      <Tag color="primary">spin</Tag>
                    </Stack>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon name="activity" size={24} />
                      <Tag color="slate">{t("静态", "Static")}</Tag>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>

              <Card variant="outline" size="sm">
                <CardHeader>
                  <CardTitle>{t("自定义 SVG", "Custom SVG")}</CardTitle>
                  <p className="text-xs text-[var(--star-fg-2)]">
                    {t("路径与组合图形直接传给 Icon。", "Pass paths and composite shapes directly to Icon.")}
                  </p>
                </CardHeader>
                <CardContent>
                  <Stack align="center" gap="lg" wrap>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon size={24} label={t("自定义加号", "Custom plus")}>
                        <path d="M12 3v18M3 12h18" />
                      </Icon>
                      <span className="text-[10px] text-[var(--star-fg-3)]">{t("路径", "Path")}</span>
                    </Stack>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon size={24} label={t("自定义徽章", "Custom badge")}>
                        <path d="M12 2.8 15 9l6.8 1-4.9 4.8 1.2 6.7-6.1-3.2-6.1 3.2 1.2-6.7-4.9-4.8L9 9l3-6.2Z" />
                        <circle cx="12" cy="12" r="2.2" />
                      </Icon>
                      <span className="text-[10px] text-[var(--star-fg-3)]">
                        {t("组合", "Composite")}
                      </span>
                    </Stack>
                  </Stack>
                  <p className="mt-4 text-xs leading-relaxed text-[var(--star-fg-2)]">
                    {t(
                      "只提供 SVG 子节点，不需要另造一套图标组件。",
                      "Just provide SVG children; no need to build another icon component.",
                    )}
                  </p>
                </CardContent>
              </Card>

              <Card variant="outline" size="sm">
                <CardHeader>
                  <CardTitle>{t("自定义 Icon Pack", "Custom Icon Pack")}</CardTitle>
                  <p className="text-xs text-[var(--star-fg-2)]">
                    {t("注册后通过 pack:name 读取字形。", "Register a pack, then read glyphs via pack:name.")}
                  </p>
                </CardHeader>
                <CardContent>
                  <Stack align="center" gap="lg" wrap>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon
                        name="demo-brand:logo"
                        size={24}
                        label={t("演示品牌标记", "Demo brand mark")}
                      />
                      <span className="font-mono text-[10px] text-[var(--star-fg-3)]">logo</span>
                    </Stack>
                    <Stack direction="column" align="center" gap="xs">
                      <Icon
                        name="demo-brand:orbit"
                        size={24}
                        label={t("演示轨道图标", "Demo orbit icon")}
                      />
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
                  <CardTitle>{t("材质图标", "Material icons")}</CardTitle>
                  <p className="mt-1 text-xs text-[var(--star-fg-2)]">
                    {t(
                      "每套内置材质都为全部字形提供专属图形，并在之上叠加 data-star-icon-style 与材质 CSS 钩子控制描边、连接和滤镜。",
                      "Each built-in material provides dedicated artwork for every glyph, layered with data-star-icon-style and material CSS hooks to control strokes, joins and filters.",
                    )}
                  </p>
                </div>
                <Tag color="primary">
                  {t(
                    `${packs.length} × ${ICON_NAMES.length} 字形`,
                    `${packs.length} × ${ICON_NAMES.length} glyphs`,
                  )}
                </Tag>
              </Stack>
            </CardHeader>
            <CardContent>
              <Grid minColumnWidth="8.5rem" gap="var(--star-space-2)">
                {packs.map((pack) => (
                  <Card
                    key={pack.id}
                    surface={pack.id}
                    variant="muted"
                    size="sm"
                    className="min-w-0"
                  >
                    <Stack align="center" gap="sm">
                      <Stack direction="row" align="center" gap="xs">
                        <Icon name="activity" size={20} className="size-7 [&>svg]:size-7" />
                        <Icon
                          name="sparkles"
                          size={24}
                          className="size-9 [&>svg]:size-9"
                        />
                        <Icon name="heart" size={20} className="size-7 [&>svg]:size-7" />
                      </Stack>
                      <Stack direction="column" gap="none" className="min-w-0">
                        <span className="truncate text-xs font-medium text-[var(--star-fg)]">
                          {isEn ? (PACK_LABEL_EN[pack.id] ?? pack.label) : pack.label}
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

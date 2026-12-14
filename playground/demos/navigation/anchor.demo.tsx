import { useState } from "react";
import { Anchor, Card, Stack, Tag, Title } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 锚点目录：嵌套条目、滚动高亮与点击平滑跳转。 */
export function AnchorDemo() {
  const { t } = useI18n();
  const items = [
    {
      id: "anchor-overview",
      title: t("概览", "Overview"),
      children: [
        { id: "anchor-install", title: t("安装", "Install") },
        { id: "anchor-usage", title: t("用法", "Usage") },
      ],
    },
    { id: "anchor-api", title: "API" },
    { id: "anchor-faq", title: t("常见问题", "FAQ") },
  ];
  const [active, setActive] = useState("anchor-overview");

  return (
    <Stack direction="row" gap="lg" className="items-start">
      <Card className="sticky top-4 w-44 shrink-0 p-3">
        <Anchor items={items} activeId={active} onActiveChange={setActive} offset={16} />
      </Card>
      <Stack gap="lg" className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--star-fg-3)]">{t("当前章节", "Current section")}</span>
          <Tag color="primary">{active}</Tag>
        </div>
        <Card id="anchor-overview" className="scroll-mt-4 p-4">
          <Title id="anchor-overview-title" title={t("概览", "Overview")} as="h2" size="md" />
          <p className="mt-2 text-sm leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "Anchor 递归渲染嵌套目录，并用 IntersectionObserver 跟踪当前章节。点击条目按 offset 预留顶部距离，移动端可把同一份数据换成抽屉形态。",
              "Anchor recursively renders nested entries and tracks the current section with IntersectionObserver. Clicking an entry reserves top space according to offset; on mobile the same data can be shown as a drawer.",
            )}
          </p>
        </Card>
        <Card id="anchor-install" className="p-4">
          <Title title={t("安装", "Install")} as="h2" size="md" />
          <p className="mt-2 text-sm leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "从公开入口导入 Anchor；目录项只需要 id、title 与可选 children。",
              "Import Anchor from the public entry; entries only need id, title and optional children.",
            )}
          </p>
        </Card>
        <Card id="anchor-usage" className="p-4">
          <Title title={t("用法", "Usage")} as="h2" size="md" />
          <p className="mt-2 text-sm leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "受控时传 activeId；不传则内部维护高亮，滚动与点击都会更新。",
              "Pass activeId for controlled usage; otherwise highlight state is managed internally and updates on both scroll and click.",
            )}
          </p>
        </Card>
        <Card id="anchor-api" className="p-4">
          <Title title="API" as="h2" size="md" />
          <p className="mt-2 text-sm leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "主要字段：items、activeId、offset、indent、observe、scrollContainer 与 renderItem。",
              "Main fields: items, activeId, offset, indent, observe, scrollContainer and renderItem.",
            )}
          </p>
        </Card>
        <Card id="anchor-faq" className="p-4">
          <Title title={t("常见问题", "FAQ")} as="h2" size="md" />
          <p className="mt-2 text-sm leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "目标元素不存在时点击不做任何事；减弱动效下自动改用 instant 滚动。",
              "Clicking a missing target does nothing; under reduced motion it falls back to instant scrolling.",
            )}
          </p>
        </Card>
      </Stack>
    </Stack>
  );
}

import { useState } from "react";
import { Anchor, Card, Stack, Tag, Title } from "@heikeson/starui";

const ITEMS = [
  {
    id: "anchor-overview",
    title: "概览",
    children: [
      { id: "anchor-install", title: "安装" },
      { id: "anchor-usage", title: "用法" },
    ],
  },
  { id: "anchor-api", title: "API" },
  { id: "anchor-faq", title: "常见问题" },
];

/** 锚点目录：嵌套条目、滚动高亮与点击平滑跳转。 */
export function AnchorDemo() {
  const [active, setActive] = useState("anchor-overview");

  return (
    <Stack direction="row" gap="lg" className="items-start">
      <Card className="sticky top-4 w-44 shrink-0 p-3">
        <Anchor items={ITEMS} activeId={active} onActiveChange={setActive} offset={16} />
      </Card>
      <Stack gap="lg" className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--star-fg-3)]">当前章节</span>
          <Tag color="primary">{active}</Tag>
        </div>
        <Card id="anchor-overview" className="scroll-mt-4 p-4">
          <Title id="anchor-overview-title" title="概览" as="h2" size="md" />
          <p className="mt-2 text-sm leading-relaxed text-[var(--star-fg-2)]">
            Anchor 递归渲染嵌套目录，并用 IntersectionObserver 跟踪当前章节。点击条目按 offset
            预留顶部距离，移动端可把同一份数据换成抽屉形态。
          </p>
        </Card>
        <Card id="anchor-install" className="p-4">
          <Title title="安装" as="h2" size="md" />
          <p className="mt-2 text-sm leading-relaxed text-[var(--star-fg-2)]">
            从公开入口导入 Anchor；目录项只需要 id、title 与可选 children。
          </p>
        </Card>
        <Card id="anchor-usage" className="p-4">
          <Title title="用法" as="h2" size="md" />
          <p className="mt-2 text-sm leading-relaxed text-[var(--star-fg-2)]">
            受控时传 activeId；不传则内部维护高亮，滚动与点击都会更新。
          </p>
        </Card>
        <Card id="anchor-api" className="p-4">
          <Title title="API" as="h2" size="md" />
          <p className="mt-2 text-sm leading-relaxed text-[var(--star-fg-2)]">
            主要字段：items、activeId、offset、indent、observe、scrollContainer 与 renderItem。
          </p>
        </Card>
        <Card id="anchor-faq" className="p-4">
          <Title title="常见问题" as="h2" size="md" />
          <p className="mt-2 text-sm leading-relaxed text-[var(--star-fg-2)]">
            目标元素不存在时点击不做任何事；减弱动效下自动改用 instant 滚动。
          </p>
        </Card>
      </Stack>
    </Stack>
  );
}

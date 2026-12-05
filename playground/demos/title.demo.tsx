import { Title } from "@heikeson/starui";

/** 标题：小字 + 主标题 + 说明，可选底部细线；层级用 as 控制。 */
export function TitleDemo() {
  return (
    <div className="flex flex-col gap-6">
      <Title eyebrow="组件库" title="标题区块" description="三段结构，只做排版，不承载交互。" divider />
      <Title size="lg" as="h3" title="大号标题" description="用于页面或区块的开头。" />
      <Title size="sm" title="小号标题" />
    </div>
  );
}

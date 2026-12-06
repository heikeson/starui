import { Title } from "@heikeson/starui";
import { Badge } from "@heikeson/starui";

/** 标题：小字 + 主标题 + 说明，可选底部细线；层级用 as 控制。 */
export function TitleDemo() {
  return (
    <div className="flex flex-col gap-6">
      <Title eyebrow="组件库" title="标题区块" description="三段结构，只做排版，不承载交互。" divider />
      <Title size="lg" as="h3" title="大号标题" description="用于页面或区块的开头。" />
      <Title size="sm" title="小号标题" />
      <Title
        align="center"
        weight="normal"
        title="居中标题"
        description="align=center + weight=normal"
      />
      <Title
        align="right"
        title="右侧标题"
        extra={<Badge variant="primary">extra 槽位</Badge>}
        description="extra 可放操作或状态。"
      />
      <div className="w-64">
        <Title
          truncate
          title="这是一段很长很长、需要单行截断的标题文本"
          description="truncate 同时作用于标题与说明。"
        />
      </div>
    </div>
  );
}

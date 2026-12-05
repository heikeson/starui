import { Tag } from "@heikeson/starui";

/** 标签：五种语气、两档尺寸，带关闭按钮的写法和纯展示的分开写。 */
export function TagDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Tag>默认</Tag>
        <Tag tone="primary">主色</Tag>
        <Tag tone="success">已发布</Tag>
        <Tag tone="warning">待审核</Tag>
        <Tag tone="danger">失败</Tag>
        <Tag size="sm" tone="primary">
          小号
        </Tag>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Tag closable onClose={() => {}}>
          可移除
        </Tag>
        <Tag tone="success" closable onClose={() => {}}>
          上线成功
        </Tag>
      </div>
    </div>
  );
}

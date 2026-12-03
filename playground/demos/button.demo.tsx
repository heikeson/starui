import { Button } from "@heikeson/starui";

/** 按钮：5 种变体 × 4 种尺寸，含加载与禁用态。 */
export function ButtonDemo() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button>主要操作</Button>
        <Button variant="secondary">次要操作</Button>
        <Button variant="outline">描边</Button>
        <Button variant="ghost">幽灵</Button>
        <Button variant="danger">删除</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">小号</Button>
        <Button size="md">中号</Button>
        <Button size="lg">大号</Button>
        <Button size="icon" aria-label="新增">
          +
        </Button>
        <Button loading>提交中</Button>
        <Button disabled>禁用</Button>
      </div>
    </div>
  );
}

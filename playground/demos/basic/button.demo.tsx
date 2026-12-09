import { Button, SizeProvider } from "@heikeson/starui";

/** 按钮：5 种变体 × 5 档尺寸，含 px 自定义、加载与禁用态。 */
export function ButtonDemo() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button>主要操作</Button>
        <Button type="default">默认</Button>
        <Button type="dashed">虚线</Button>
        <Button type="text">文本</Button>
        <Button type="link">链接</Button>
        <Button danger>危险</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">小号</Button>
        <Button size="md">中号</Button>
        <Button size="lg">大号</Button>
        <Button size="xl">超大</Button>
        <Button size="icon" aria-label="新增">
          +
        </Button>
        <Button icon={<span aria-hidden="true">＋</span>}>图标槽位</Button>
        <Button loading>提交中</Button>
        <Button disabled>禁用</Button>
      </div>
      <div className="w-64">
        <Button block>块级按钮</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary">旧版 secondary</Button>
        <Button variant="outline">旧版 outline</Button>
        <Button variant="ghost">旧版 ghost</Button>
        <Button variant="danger">旧版 danger</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button radius="sm">小圆角</Button>
        <Button radius="lg">大圆角</Button>
        <Button radius="full">胶囊</Button>
        <Button radius="12px">自定义 12px</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <SizeProvider sm={26} md={34} lg={42}>
          <Button size="sm">26px</Button>
          <Button size="md">34px</Button>
          <Button size="lg">42px</Button>
        </SizeProvider>
        <Button size={44}>单实例 44px</Button>
        <Button size={52} radius="full">
          胶囊 52px
        </Button>
      </div>
    </div>
  );
}

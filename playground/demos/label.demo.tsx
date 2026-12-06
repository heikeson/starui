import { Input, Label, Switch } from "@heikeson/starui";

/** 表单标签：与控件通过 htmlFor 关联，点击标签即聚焦控件。 */
export function LabelDemo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="label-email">邮箱</Label>
        <Input id="label-email" type="email" placeholder="you@example.com" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="label-password">密码</Label>
        <Input id="label-password" type="password" placeholder="至少 8 位" />
      </div>

      <div className="flex items-center justify-between gap-3 sm:col-span-2">
        <Label htmlFor="label-switch" className="text-sm">
          接收新文章通知
        </Label>
        <Switch id="label-switch" defaultChecked />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label size="sm" htmlFor="label-small">小号标签</Label>
        <Input id="label-small" placeholder="size=sm" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label optional htmlFor="label-optional">可选字段</Label>
        <Input id="label-optional" placeholder="optional 标记" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label tone="danger" htmlFor="label-danger">危险字段</Label>
        <Input id="label-danger" invalid placeholder="tone=danger" />
      </div>

      <p className="text-xs text-[var(--star-fg-3)] sm:col-span-2">
        Label 只负责字重与颜色，关联靠 htmlFor + 控件 id；size / optional / tone 三档可组合。
      </p>
    </div>
  );
}

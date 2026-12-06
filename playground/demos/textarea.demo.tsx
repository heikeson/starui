import { Label, Textarea } from "@heikeson/starui";

/** 多行输入：常规、校验失败、自动撑高。 */
export function TextareaDemo() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="textarea-bio">个人简介</Label>
        <Textarea id="textarea-bio" placeholder="一句话介绍你自己" rows={3} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="textarea-invalid">校验失败</Label>
        <Textarea
          id="textarea-invalid"
          invalid
          defaultValue="太短了"
          aria-describedby="textarea-invalid-hint"
        />
        <p id="textarea-invalid-hint" className="text-xs text-[var(--star-danger)]">
          至少 20 个字符。
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="textarea-auto">自动撑高</Label>
        <Textarea
          id="textarea-auto"
          autoResize
          rows={2}
          defaultValue="内容变多时高度跟着长，不会出现内部滚动条。\n继续输入试试。"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <Label size="sm" htmlFor="textarea-sm">小号</Label>
          <Textarea id="textarea-sm" size="sm" resize="none" placeholder="size=sm" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label size="sm" htmlFor="textarea-lg">大号</Label>
          <Textarea id="textarea-lg" size="lg" resize="both" placeholder="size=lg" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label size="sm" htmlFor="textarea-count">字数</Label>
          <Textarea id="textarea-count" showCount maxLength={60} defaultValue="带字数统计" />
        </div>
      </div>

      <Textarea status="success" defaultValue="成功状态" />
      <Textarea status="warning" defaultValue="警告状态" />
    </div>
  );
}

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
    </div>
  );
}

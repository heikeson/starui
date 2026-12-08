import { Separator } from "@heikeson/starui";

/** 分隔线：水平与垂直两种方向。 */
export function SeparatorDemo() {
  return (
    <div className="flex flex-col gap-5 text-sm text-[var(--star-fg-2)]">
      <div className="flex flex-col gap-3">
        <span>上部内容</span>
        <Separator />
        <Separator variant="dashed" size="md" />
        <Separator label="带标签的分隔" />
        <span>下部内容（水平方向占满整行）</span>
      </div>

      <div className="flex h-14 items-center gap-4">
        <span>左</span>
        <Separator orientation="vertical" />
        <span>中</span>
        <Separator orientation="vertical" />
        <span>右</span>
        <span className="text-xs text-[var(--star-fg-3)]">垂直方向撑满父级高度</span>
      </div>
    </div>
  );
}

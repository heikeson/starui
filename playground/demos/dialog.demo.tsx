import { useState } from "react";
import { Button, Dialog, DialogClose, Switch } from "@heikeson/starui";

/** 弹层：原生 dialog + showModal；可关掉入场 / 退场动画。 */
export function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [animated, setAnimated] = useState(true);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => setOpen(true)}>打开弹层</Button>
        <span className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
          <Switch
            size="sm"
            checked={animated}
            onCheckedChange={setAnimated}
            aria-label="播放动画"
          />
          动画 {animated ? "开" : "关"}（animated={String(animated)}）
        </span>
      </div>
      <span className="text-xs text-[var(--star-fg-3)]">
        Esc、点击遮罩均可关闭；关闭时先播退场动画再真正 close()，遮罩与面板一起淡出。
      </span>

      <Dialog
        open={open}
        onOpenChange={setOpen}
        animated={animated}
        title="删除这个项目？"
        description="删除后 30 天内可在回收站恢复，之后不可找回。"
      >
        <div className="mt-2 rounded-[var(--star-radius-sm)] border border-[var(--star-danger)] bg-[var(--star-danger-soft)] p-3 text-xs leading-relaxed text-[var(--star-danger)]">
          将同时移除 12 条部署记录与全部构建缓存。
        </div>
        <div className="mt-3 flex items-center justify-end gap-2">
          <DialogClose onClick={() => setOpen(false)}>取消</DialogClose>
          <Button variant="danger" onClick={() => setOpen(false)}>
            确认删除
          </Button>
        </div>
      </Dialog>
    </div>
  );
}

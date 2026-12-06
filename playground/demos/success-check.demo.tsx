import { useState } from "react";
import { Button, SuccessCheck } from "@heikeson/starui";

/** 状态对勾：圆圈淡入 + 勾选描边，支持三档尺寸、失败语气与关闭动画。 */
export function SuccessCheckDemo() {
  const [replay, setReplay] = useState(0);

  return (
    <div className="flex flex-col gap-5">
      <div key={replay} className="flex flex-wrap items-center gap-6">
        <SuccessCheck size="sm" />
        <SuccessCheck />
        <SuccessCheck size="lg" label="保存成功" />
        <SuccessCheck tone="danger" label="校验失败" />
        <SuccessCheck variant="cross" showLabel label="删除失败" />
        <SuccessCheck variant="warning" showLabel label="需要确认" />
        <SuccessCheck animated={false} label="静态对勾" />
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setReplay((value) => value + 1)}>
          重播描边
        </Button>
        <span className="text-xs text-[var(--star-fg-3)]">圆圈淡入 + 路径按 dashoffset 描出</span>
      </div>
    </div>
  );
}

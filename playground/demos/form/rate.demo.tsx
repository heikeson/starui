import { useState } from "react";
import { Rate } from "@heikeson/starui";

/** 评分：悬停预览、点击落值；只读形态用于展示已有评分。 */
export function RateDemo() {
  const [score, setScore] = useState(3);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <Rate value={score} onValueChange={setScore} />
        <span className="text-sm tabular-nums text-[var(--star-fg-2)]">{score}.0</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-[var(--star-fg-3)]">只读</span>
        <Rate readOnly defaultValue={4} size="sm" label="平均评分" />
      </div>
      <Rate readOnly defaultValue={5} size="lg" label="精选推荐" />
      <div className="flex items-center gap-3">
        <span className="text-xs text-[var(--star-fg-3)]">半星 / 可清空</span>
        <Rate allowHalf clearable defaultValue={2.5} label="半星评分" />
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-[var(--star-fg-3)]">自定义字符</span>
        <Rate
          defaultValue={3}
          character={<span className="text-sm">♥</span>}
          label="爱心评分"
        />
      </div>
    </div>
  );
}

import { useState } from "react";
import { Rate, Switch } from "@heikeson/starui";

/** 评分：悬停预览、点击落值；只读形态用于展示已有评分。 */
export function RateDemo() {
  const [score, setScore] = useState(3);
  const [bouncy, setBouncy] = useState(true);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--star-fg-2)]">
            落点回弹 · animated
          </span>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            <Switch checked={bouncy} onCheckedChange={setBouncy} />
            {String(bouncy)}
          </label>
        </div>
        <div className="flex items-center gap-3">
          <Rate value={score} onValueChange={setScore} animated={bouncy} label="可回弹评分" />
          <span className="text-sm tabular-nums text-[var(--star-fg-2)]">{score}.0</span>
        </div>
        <p className="text-xs text-[var(--star-fg-3)]">
          默认 <code>animated=false</code>，点星只是平滑放大；打开后被点中的星星会放大到 1.28 再回落。
        </p>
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

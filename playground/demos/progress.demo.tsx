import { useState } from "react";
import { Progress } from "@heikeson/starui";

/** 进度条：可拖动调节，附静态读数。 */
export function ProgressDemo() {
  const [value, setValue] = useState(42);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs text-[var(--star-fg-2)]">
          <span>上传进度</span>
          <span className="tabular-nums">{value}%</span>
        </div>
        <Progress value={value} label="上传进度" />
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          aria-label="调整上传进度"
          className="mt-1 w-full accent-[var(--star-primary)]"
        />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-[var(--star-fg-3)]">配额 24%</span>
          <Progress value={24} label="配额使用 24%" />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-[var(--star-fg-3)]">配额已满</span>
          <Progress value={100} label="配额已满" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Progress value={36} size="sm" tone="success" showInfo label="小号成功" />
          <Progress value={58} size="md" tone="warning" wave showInfo label="中号警告" />
          <Progress value={82} size="lg" tone="danger" showInfo label="大号危险" />
          <Progress
            value={64}
            tone="primary"
            duration={800}
            showInfo
            infoFormat={(current, max) => `${current} / ${max}`}
            label="自定义读数"
          />
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Progress variant="circle" value={72} size="sm" showInfo label="圆环小号" />
          <Progress variant="circle" value={72} size="md" tone="success" showInfo label="圆环中号" />
          <Progress variant="circle" value={72} size="lg" tone="warning" showInfo label="圆环大号" />
        </div>
      </div>
    </div>
  );
}

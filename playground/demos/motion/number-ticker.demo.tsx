import { useState } from "react";
import { Button, NumberTicker } from "@heikeson/starui";

/** 数字滚动：改数值即可看到插值，系统减弱动效时直接跳变。 */
export function NumberTickerDemo() {
  const [value, setValue] = useState(12840);
  const [bouncy, setBouncy] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant={bouncy ? "outline" : "primary"}
            onClick={() => setBouncy(false)}
          >
            easing=&quot;smooth&quot;（默认）
          </Button>
          <Button
            size="sm"
            variant={bouncy ? "primary" : "outline"}
            onClick={() => setBouncy(true)}
          >
            easing=&quot;bounce&quot;
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <NumberTicker
            value={value}
            easing={bouncy ? "bounce" : "smooth"}
            className="text-2xl font-semibold text-[var(--star-fg)]"
          />
          <span className="text-xs text-[var(--star-fg-3)]">
            {bouncy ? "末尾过冲再回落" : "单调逼近，与既有观感一致"}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-[var(--star-fg-3)]">累计构建</span>
          <NumberTicker value={value} className="text-2xl font-semibold text-[var(--star-fg)]" />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-[var(--star-fg-3)]">本月支出</span>
          <NumberTicker
            value={value / 100}
            decimals={2}
            prefix="¥"
            className="text-2xl font-semibold text-[var(--star-fg)]"
          />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-[var(--star-fg-3)]">成功率</span>
          <NumberTicker
            value={99.6}
            decimals={1}
            suffix="%"
            className="text-2xl font-semibold text-[var(--star-fg)]"
          />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-[var(--star-fg-3)]">percent</span>
          <NumberTicker value={99.6} format="percent" size="sm" />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-[var(--star-fg-3)]">compact</span>
          <NumberTicker value={1284000} format="compact" size="lg" />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setValue((current) => current + 120)}>
          +120
        </Button>
        <Button size="sm" variant="outline" onClick={() => setValue((current) => current + 2400)}>
          +2 400
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setValue(0)}>
          归零
        </Button>
        <span className="text-xs text-[var(--star-fg-3)]">900ms 三次缓出，数字等宽不抖动</span>
      </div>
    </div>
  );
}

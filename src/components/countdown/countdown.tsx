"use client";

import { useEffect, useState } from "react";
import { cn } from "../../lib/cn";

/** 倒计时属性 */
export interface CountdownProps {
  /** 目标时间：时间戳（毫秒）或 Date */
  to: number | Date;
  /** 是否显示天数，默认 true */
  showDays?: boolean;
  /** 归零回调，只会触发一次 */
  onEnd?: () => void;
  className?: string;
}

/** 剩余时间拆分 */
interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

/**
 * 把剩余毫秒拆成天 / 时 / 分 / 秒
 * @param ms 剩余毫秒
 * @returns 拆分结果
 */
export function splitRemaining(ms: number): Remaining {
  const safe = Math.max(0, ms);
  const totalSeconds = Math.floor(safe / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: safe === 0,
  };
}

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * 倒计时
 * 每秒刷新一次，用 tabular-nums 保证数字等宽不跳动；
 * 到点后停在 00:00 并触发一次 onEnd，不会继续跑定时器。
 * @param props 目标时间、天数开关与归零回调
 * @returns 倒计时文本
 */
export function Countdown({ to, showDays = true, onEnd, className }: CountdownProps) {
  const target = typeof to === "number" ? to : to.getTime();
  const [remaining, setRemaining] = useState(() => splitRemaining(target - Date.now()));

  useEffect(() => {
    setRemaining(splitRemaining(target - Date.now()));
    const timer = window.setInterval(() => {
      const next = splitRemaining(target - Date.now());
      setRemaining(next);
      if (next.done) {
        window.clearInterval(timer);
        onEnd?.();
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [target, onEnd]);

  return (
    <span
      role="timer"
      aria-live="off"
      className={cn("inline-flex items-baseline gap-1 tabular-nums text-[var(--star-fg)]", className)}
    >
      {showDays && remaining.days > 0 ? (
        <>
          <span>{remaining.days}</span>
          <span className="text-[0.7em] text-[var(--star-fg-3)]">天</span>
        </>
      ) : null}
      <span>{pad(remaining.hours)}</span>
      <span className="text-[var(--star-fg-3)]">:</span>
      <span>{pad(remaining.minutes)}</span>
      <span className="text-[var(--star-fg-3)]">:</span>
      <span>{pad(remaining.seconds)}</span>
    </span>
  );
}

"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { pad } from "../../lib/pad";

/** 倒计时属性 */
export interface CountdownProps {
  /** 目标时间：时间戳（毫秒）或 Date */
  to: number | Date;
  /** 是否显示天数，默认 true */
  showDays?: boolean;
  /** 归零回调，只会触发一次 */
  onEnd?: () => void;
  /** 格式串：DD / HH / mm / ss；也可传函数完全自定义 */
  format?: string | ((remaining: Remaining) => ReactNode);
  /** 版式，默认 text */
  variant?: "text" | "blocks";
  /** 尺寸：预设档位或任意 px 字号，默认 md */
  size?: "sm" | "md" | "lg" | number;
  /** 追加到根节点的类名 */
  className?: string;
  /** 追加到根节点的内联样式 */
  style?: CSSProperties;
}

/** 剩余时间拆分 */
export interface Remaining {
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

/**
 * 倒计时
 * 每秒刷新一次，用 tabular-nums 保证数字等宽不跳动；
 * 到点后停在 00:00 并触发一次 onEnd，不会继续跑定时器。
 * @param props 目标时间、天数开关与归零回调
 * @returns 倒计时文本
 */
export function Countdown({
  to,
  showDays = true,
  onEnd,
  format,
  variant = "text",
  size = "md",
  className,
  style,
}: CountdownProps) {
  const target = typeof to === "number" ? to : to.getTime();
  // 初始值必须可预测：读 Date.now() 会让服务端与客户端首帧不一致（水合告警 + 数字跳变）
  const [remaining, setRemaining] = useState<Remaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    done: true,
  });
  const endedRef = useRef(false);
  const onEndRef = useRef(onEnd);

  useEffect(() => {
    onEndRef.current = onEnd;
  }, [onEnd]);

  useEffect(() => {
    // 换目标时间要允许重新触发一次
    endedRef.current = false;
    setRemaining(splitRemaining(target - Date.now()));
    const timer = window.setInterval(() => {
      const next = splitRemaining(target - Date.now());
      setRemaining(next);
      if (next.done) {
        window.clearInterval(timer);
        // 父组件重渲染换回调时不要再触发一遍（文档承诺「只触发一次」）
        if (!endedRef.current) {
          endedRef.current = true;
          onEndRef.current?.();
        }
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  const sizeStyle = {
    ...(typeof size === "number" && size > 0 ? { fontSize: `${size}px` } : {}),
    ...style,
  };
  const sizeClass = typeof size === "number" ? "" : size === "sm" ? "text-sm" : size === "lg" ? "text-2xl" : "text-base";

  if (typeof format === "function") {
    return (
      <span
        role="timer"
        aria-live="off"
        data-star-countdown=""
        data-size={String(size)}
        style={sizeStyle}
        className={cn("tabular-nums", className)}
      >
        {format(remaining)}
      </span>
    );
  }

  if (format) {
    const text = format
      .replace("DD", pad(remaining.days))
      .replace("HH", pad(remaining.hours))
      .replace("mm", pad(remaining.minutes))
      .replace("ss", pad(remaining.seconds));
    return (
      <span
        role="timer"
        aria-live="off"
        data-star-countdown=""
        data-size={String(size)}
        style={sizeStyle}
        className={cn("tabular-nums text-[var(--star-fg)]", className)}
      >
        {text}
      </span>
    );
  }

  if (variant === "blocks") {
    const units = [
      ...(showDays && remaining.days > 0 ? [{ value: remaining.days, label: "天" }] : []),
      { value: remaining.hours, label: "时" },
      { value: remaining.minutes, label: "分" },
      { value: remaining.seconds, label: "秒" },
    ];
    return (
      <span
        role="timer"
        aria-live="off"
        data-star-countdown=""
        data-size={String(size)}
        style={sizeStyle}
        className={cn("inline-flex items-end gap-1 tabular-nums", className)}
      >
        {units.map((unit, index) => (
          <span key={unit.label} className="inline-flex items-end gap-1">
            <span className="flex flex-col items-center gap-0.5">
              <span
                className={cn(
                  "rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface-2)] px-2 py-1 font-semibold text-[var(--star-fg)]",
                  sizeClass,
                )}
              >
                {pad(unit.value)}
              </span>
              <span className="text-star-2xs text-[var(--star-fg-3)]">{unit.label}</span>
            </span>
            {index < units.length - 1 ? (
              <span className="pb-4 text-[var(--star-fg-3)]">:</span>
            ) : null}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span
      role="timer"
      aria-live="off"
      data-star-countdown=""
      data-size={String(size)}
      style={sizeStyle}
      className={cn("inline-flex items-baseline gap-1 tabular-nums text-[var(--star-fg)]", sizeClass, className)}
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

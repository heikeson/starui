"use client";

import { useEffect, useRef, useState, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { prefersReducedMotion } from "../../lib/reduced-motion";

/** 数字滚动属性 */
export interface NumberTickerProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** 目标值 */
  value: number;
  /** 首次渲染的起始值，默认 0 */
  defaultValue?: number;
  /** 过渡时长（毫秒），传 0 表示直接跳变 */
  duration?: number;
  /** 小数位 */
  decimals?: number;
  /** 前缀，如货币符号 */
  prefix?: string;
  /** 后缀，如单位 */
  suffix?: string;
  /** 数字格式化地区，默认 zh-CN */
  locale?: string;
  /** 格式：普通小数 / 百分比 / 紧凑计数 */
  format?: "decimal" | "percent" | "compact";
  /** 字号，默认 md */
  size?: "sm" | "md" | "lg";
  /** 是否播放滚动动画，默认 true；传 false 时直接显示目标值 */
  animated?: boolean;
}

/**
 * 数字滚动
 * 用 requestAnimationFrame 做三次缓出插值；系统开启「减弱动效」时直接跳到目标值。
 * @param props 目标值、起始值、时长与格式化选项
 * @returns 数字文本
 */
export function NumberTicker({
  value,
  defaultValue = 0,
  duration = 900,
  decimals = 0,
  prefix,
  suffix,
  locale = "zh-CN",
  format = "decimal",
  size = "md",
  animated = true,
  className,
  ...props
}: NumberTickerProps) {
  const [display, setDisplay] = useState(defaultValue);
  const frameRef = useRef<number | null>(null);
  const currentRef = useRef(defaultValue);

  useEffect(() => {
    const from = currentRef.current;
    if (from === value) return;

    const settle = () => {
      currentRef.current = value;
      setDisplay(value);
    };

    if (!animated || prefersReducedMotion() || duration <= 0) {
      settle();
      return;
    }

    const start = performance.now();
    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - ratio) ** 3;
      const next = from + (value - from) * eased;
      currentRef.current = next;
      setDisplay(next);

      if (ratio < 1) {
        frameRef.current = window.requestAnimationFrame(tick);
        return;
      }

      frameRef.current = null;
      settle();
    };

    frameRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [value, duration, animated]);

  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    style: format === "percent" ? "percent" : "decimal",
    notation: format === "compact" ? "compact" : "standard",
  }).format(format === "percent" ? display / 100 : display);

  return (
    <span
      className={cn(
        "tabular-nums",
        size === "sm" ? "text-sm" : size === "lg" ? "text-2xl" : "text-base",
        className,
      )}
      data-star-number-ticker=""
      data-star-motion=""
      data-format={format}
      data-size={size}
      {...props}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

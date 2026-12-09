"use client";

import { useEffect, useState, type HTMLAttributes } from "react";
import dayjs from "dayjs";
// dayjs 没有 exports 映射，子路径必须带扩展名，否则产物在原生 Node ESM 下 ERR_MODULE_NOT_FOUND
import relativeTime from "dayjs/plugin/relativeTime.js";
import "dayjs/locale/zh-cn.js";
import { cn } from "../../lib/cn";

dayjs.extend(relativeTime);
dayjs.locale("zh-cn");

/** 时间展示格式 */
export type TimeFormat = "relative" | "absolute" | "calendar";

/** 时间属性 */
export interface TimeProps extends Omit<HTMLAttributes<HTMLTimeElement>, "children" | "title"> {
  /** 时间戳、Date 或可被 dayjs 解析的字符串 */
  value: number | string | Date;
  /** 展示格式，默认 relative */
  format?: TimeFormat;
  /** 相对时间自动刷新，默认 false */
  live?: boolean;
  /** 刷新间隔（秒），默认 60 */
  interval?: number;
  /** 悬浮显示的绝对时间，默认 true */
  title?: boolean;
}

/**
 * 格式化时间
 * @param value 时间
 * @param format 展示格式
 * @returns 展示文本
 */
export function formatTime(value: number | string | Date, format: TimeFormat): string {
  const date = dayjs(value);
  if (!date.isValid()) return "—";
  if (format === "relative") return date.fromNow();
  if (format === "absolute") return date.format("YYYY-MM-DD HH:mm");

  const now = dayjs();
  if (date.isSame(now, "day")) return `今天 ${date.format("HH:mm")}`;
  if (date.isSame(now.subtract(1, "day"), "day")) return `昨天 ${date.format("HH:mm")}`;
  if (date.isSame(now, "year")) return date.format("MM-DD HH:mm");
  return date.format("YYYY-MM-DD");
}

/**
 * 时间
 * 支持相对、绝对与日历式三档格式；`live` 只在相对时间下启动定时刷新。
 * @param props 时间值、格式与刷新配置
 * @returns time 元素
 */
export function Time({
  className,
  value,
  format = "relative",
  live = false,
  interval = 60,
  title = true,
  ...props
}: TimeProps) {
  const [, setTick] = useState(0);
  const date = dayjs(value);
  const text = formatTime(value, format);

  useEffect(() => {
    if (!live || format !== "relative") return;
    const timer = window.setInterval(() => setTick((tick) => tick + 1), Math.max(1, interval) * 1000);
    return () => window.clearInterval(timer);
  }, [live, format, interval]);

  return (
    <time
      dateTime={date.isValid() ? date.toISOString() : undefined}
      title={title && date.isValid() ? date.format("YYYY-MM-DD HH:mm:ss") : undefined}
      data-star-time=""
      data-format={format}
      className={cn("inline tabular-nums text-[var(--star-fg-2)]", className)}
      {...props}
    >
      {text}
    </time>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { prefersReducedMotion } from "../../lib/reduced-motion";

/** 打字机属性 */
export interface TypewriterProps {
  /** 单段文本，或多段轮流播放 */
  text: string | string[];
  /** 每字间隔毫秒，默认 55 */
  speed?: number;
  /** 首字前的等待，默认 0 */
  startDelay?: number;
  /** 一段打完后停留多久；多段文本之间也用它，默认 1200 */
  hold?: number;
  /** 多段文本是否循环，默认 false */
  loop?: boolean;
  /** 是否显示光标，默认 true */
  cursor?: boolean;
  /** 播放方式：逐字打出 / 逐字删除 */
  variant?: "type" | "delete";
  /** 光标形态 */
  cursorStyle?: "line" | "block";
  /** 额外类名 */
  className?: string;
}

/**
 * 打字机
 * 逐字追加，遇到多段文本时按 hold 切换下一段；系统要求减弱动效时直接整段显示，
 * 不启动定时器，也不会出现光标闪烁。
 * @param props 文本、速度与光标开关
 * @returns 文本元素
 */
export function Typewriter({
  text,
  speed = 55,
  startDelay = 0,
  hold = 1200,
  loop = false,
  cursor = true,
  variant = "type",
  cursorStyle = "line",
  className,
}: TypewriterProps) {
  // 用字符串做 key：调用方传内联数组时也不会每次渲染都重建依赖，导致动画不停重头开始
  const segmentsKey = Array.isArray(text) ? text.join("\u0001") : text;
  // 渲染期读 matchMedia 会让 reduce 用户在服务端/客户端首帧不一致；挂载后再读
  const [reduce, setReduce] = useState(false);
  // 光标位置和文本 key 绑定：文本一换，当帧就回到第一段，不会停在已经不存在的段上
  const [playhead, setPlayhead] = useState({ key: segmentsKey, segment: 0 });
  const segment = playhead.key === segmentsKey ? playhead.segment : 0;
  const [typed, setTyped] = useState("");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setReduce(prefersReducedMotion());
  }, []);

  useEffect(() => {
    const segments = segmentsKey.split("\u0001");

    if (reduce) {
      setTyped(segments.join(" "));
      return;
    }

    const content = segments[segment] ?? "";
    const isMulti = segments.length > 1;
    const isLast = segment === segments.length - 1;
    if (variant === "delete") {
      let index = content.length;
      setTyped(content);
      function erase() {
        index -= 1;
        setTyped(content.slice(0, Math.max(0, index)));
        if (index > 0) {
          timerRef.current = window.setTimeout(erase, speed);
          return;
        }
        if (!isMulti && !loop) return;
        if (isMulti && isLast && !loop) return;
        timerRef.current = window.setTimeout(() => {
          setPlayhead((current) => {
            const currentIndex = current.key === segmentsKey ? current.segment : 0;
            return { key: segmentsKey, segment: (currentIndex + 1) % segments.length };
          });
        }, hold);
      }
      timerRef.current = window.setTimeout(erase, segment === 0 ? startDelay : 0);
      return () => {
        if (timerRef.current) window.clearTimeout(timerRef.current);
      };
    }

    let index = 0;
    setTyped("");

    function step() {
      index += 1;
      setTyped(content.slice(0, index));
      if (index < content.length) {
        timerRef.current = window.setTimeout(step, speed);
        return;
      }
      // 打完后等一会：多段就切下一段，单段按 loop 决定是否重播
      if (!isMulti && !loop) return;
      if (isMulti && isLast && !loop) return;

      timerRef.current = window.setTimeout(() => {
        setPlayhead((current) => {
          const currentIndex = current.key === segmentsKey ? current.segment : 0;
          return { key: segmentsKey, segment: (currentIndex + 1) % segments.length };
        });
      }, hold);
    }

    timerRef.current = window.setTimeout(step, segment === 0 ? startDelay : 0);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [segmentsKey, segment, speed, startDelay, hold, loop, reduce, variant]);

  return (
    <span
      data-star-typewriter=""
      className={cn("inline-flex items-baseline text-[var(--star-fg)]", className)}
    >
      <span aria-live="polite">{typed}</span>
      {cursor && !reduce ? (
        <span
          aria-hidden="true"
          data-star-caret=""
          data-cursor-style={cursorStyle}
          className={cn(
            "ml-0.5 inline-block translate-y-[0.1em] bg-[var(--star-primary)]",
            cursorStyle === "block" ? "h-[1em] w-[0.55em] opacity-80" : "h-[1em] w-[2px]",
          )}
        />
      ) : null}
    </span>
  );
}

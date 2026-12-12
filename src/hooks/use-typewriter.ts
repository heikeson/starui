"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/reduced-motion";

/** useTypewriter 参数 */
export interface UseTypewriterOptions {
  /** 完整文本 */
  text: string;
  /** 每次触发的间隔（毫秒，最小 1） */
  intervalMs: number;
  /** 每次触发的字数步进，默认 1 */
  stepChars?: number;
  /** 是否启用打字机；false 时直接显示全文不播放，默认 true */
  enabled?: boolean;
  /** 重播键：值变化即从头重播（调速预览等场景用） */
  replayKey?: string | number;
  /** 逐字播放完成时触发一次；跳过播放（禁用 / 减弱动效 / 空文本）时不触发 */
  onComplete?: () => void;
}

/** useTypewriter 状态 */
export interface TypewriterState {
  /** 当前应显示的文本 */
  visibleText: string;
  /** 是否已播完（用于移除光标等收尾） */
  done: boolean;
}

// 服务端渲染阶段退化为 useEffect（服务端不执行）；客户端走 useLayoutEffect 在绘制前归零重播，避免闪全文
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * 打字机播放状态（受控形态）
 * 首帧输出完整文本保证 SSR / 无 JS / 爬虫可读到全文；客户端在绘制前归零再逐字（或步进）播出。
 * 与 `Typewriter` 组件的差别：本钩子只管播放状态，文本渲染与无障碍结构（如 sr-only 全文）由调用方自行组装，
 * 因此能承载组件形态覆盖不了的场景——步进提速、受控可见文本、完成回调。
 * @param options 文本、节奏、开关与完成回调
 * @returns 当前可见文本与完成标记
 */
export function useTypewriter({
  text,
  intervalMs,
  stepChars = 1,
  enabled = true,
  replayKey,
  onComplete,
}: UseTypewriterOptions): TypewriterState {
  const chars = useMemo(() => Array.from(text), [text]);
  const total = chars.length;
  // 首屏与服务端输出保持一致：初始可见全文，进而在布局阶段（绘制前）归零重播
  const [visibleCount, setVisibleCount] = useState(total);
  // 经 ref 读取回调，避免回调身份变化打断定时器或重复触发
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  // 本次播放是否真的走过逐字定时器：跳过播放（禁用 / 减弱动效 / 空文本）不触发 onComplete
  const tickedRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const reduceMotion = prefersReducedMotion();
    const playing = enabled && total > 0 && !reduceMotion;
    if (playing) tickedRef.current = false;
    setVisibleCount(playing ? 0 : total);
  }, [enabled, total, text, intervalMs, stepChars, replayKey]);

  useEffect(() => {
    if (!enabled || visibleCount >= total) return;
    tickedRef.current = true;
    const timer = setTimeout(
      () => setVisibleCount((count) => Math.min(total, count + Math.max(1, stepChars))),
      Math.max(1, intervalMs),
    );
    return () => clearTimeout(timer);
  }, [enabled, visibleCount, total, intervalMs, stepChars]);

  useEffect(() => {
    const done = visibleCount >= total;
    if (!done || !tickedRef.current) return;
    tickedRef.current = false;
    onCompleteRef.current?.();
  }, [visibleCount, total]);

  return { visibleText: chars.slice(0, visibleCount).join(""), done: visibleCount >= total };
}

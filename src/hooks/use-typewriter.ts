"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/reduced-motion";

/** useTypewriter 参数 */
export interface UseTypewriterOptions {
  /** 单句文本；与 `texts` 二选一 */
  text?: string;
  /**
   * 多句队列：播完一句、停顿、逐字删除后自动切下一句并循环（无需 `loop`）。
   * 每轮播完都会触发一次 `onComplete`；优先于 `text`。
   */
  texts?: string[];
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
  /**
   * 循环播放，默认 false：播完停顿 `pauseMs` 后逐字删除至空，再从头重打。
   * 开启后 `done` 只表示「本轮已播完」，`onComplete` 每轮播完触发一次。
   */
  loop?: boolean;
  /** 循环模式：每轮播完后的停顿（毫秒），默认 1600 */
  pauseMs?: number;
  /** 循环模式：删除阶段的间隔（毫秒），默认与 `intervalMs` 相同 */
  deleteIntervalMs?: number;
}

/** useTypewriter 状态 */
export interface TypewriterState {
  /** 当前应显示的文本 */
  visibleText: string;
  /** 是否已播完（循环模式下指本轮播完） */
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
  texts,
  intervalMs,
  stepChars = 1,
  enabled = true,
  replayKey,
  onComplete,
  loop = false,
  pauseMs = 1600,
  deleteIntervalMs,
}: UseTypewriterOptions): TypewriterState {
  // 文案队列：texts 优先；单句时退化为一项。多句队列自动轮播，无需开 loop
  const queue = useMemo(
    () => (texts && texts.length > 0 ? texts : text !== undefined ? [text] : []),
    [texts, text],
  );
  const [index, setIndex] = useState(0);
  const current = queue[index] ?? "";
  const chars = useMemo(() => Array.from(current), [current]);
  const total = chars.length;
  // 首屏与服务端输出保持一致：初始可见全文，进而在布局阶段（绘制前）归零重播
  const [visibleCount, setVisibleCount] = useState(total);
  /** 循环播放的阶段：打字 / 停顿 / 删除（非循环时恒为 typing） */
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("typing");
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
    // 重播 / 换文本 / 切循环时阶段一律回到打字；减弱动效下不进入循环删除
    setPhase("typing");
  }, [enabled, total, current, intervalMs, stepChars, replayKey, loop, texts]);

  useEffect(() => {
    if (!enabled || phase !== "typing" || visibleCount >= total) return;
    tickedRef.current = true;
    const timer = setTimeout(
      () => setVisibleCount((count) => Math.min(total, count + Math.max(1, stepChars))),
      Math.max(1, intervalMs),
    );
    return () => clearTimeout(timer);
  }, [enabled, phase, visibleCount, total, intervalMs, stepChars]);

  // 本轮打满且需要继续（开了 loop 或多句队列）：进入停顿阶段（减弱动效下不循环）
  useEffect(() => {
    if ((!loop && queue.length <= 1) || !enabled || total === 0 || phase !== "typing") return;
    if (visibleCount < total) return;
    if (prefersReducedMotion()) return;
    setPhase("holding");
  }, [loop, queue.length, enabled, total, phase, visibleCount]);

  // 停顿结束：开始逐字删除
  useEffect(() => {
    if ((!loop && queue.length <= 1) || !enabled || phase !== "holding") return;
    const timer = setTimeout(() => setPhase("deleting"), Math.max(0, pauseMs));
    return () => clearTimeout(timer);
  }, [loop, queue.length, enabled, phase, pauseMs]);

  // 删除阶段：逐字回退到空
  useEffect(() => {
    if (!enabled || phase !== "deleting" || visibleCount <= 0) return;
    const timer = setTimeout(
      () => setVisibleCount((count) => Math.max(0, count - Math.max(1, stepChars))),
      Math.max(1, deleteIntervalMs ?? intervalMs),
    );
    return () => clearTimeout(timer);
  }, [enabled, phase, visibleCount, stepChars, deleteIntervalMs, intervalMs]);

  // 删空：多句队列切下一句，单句循环则重打同一句
  useEffect(() => {
    if (phase !== "deleting" || visibleCount > 0) return;
    if (queue.length > 1) setIndex((prev) => (prev + 1) % queue.length);
    setPhase("typing");
  }, [phase, visibleCount, queue.length]);

  useEffect(() => {
    const done = visibleCount >= total;
    if (!done || !tickedRef.current) return;
    tickedRef.current = false;
    onCompleteRef.current?.();
  }, [visibleCount, total]);

  return { visibleText: chars.slice(0, visibleCount).join(""), done: visibleCount >= total };
}

"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { DURATION } from "../../lib/motion";
import { prefersReducedMotion } from "../../lib/reduced-motion";

/** 顶部进度条语气 */
export type PageLoaderTone = "primary" | "neutral";

/** 顶部进度条属性 */
export interface PageLoaderProps {
  /** 是否加载中；由 true 转 false 时走完成动画 */
  loading?: boolean;
  /** 当前进度 0 ~ 1；不传时按「假进度」自动推进，到 0.9 停住等完成 */
  progress?: number;
  /** 高度（px），默认 2 */
  height?: number;
  /** 语气，默认 primary */
  tone?: PageLoaderTone;
  /** 固定到视口顶部，默认 true；false 时绝对定位在最近的定位祖先内 */
  fixed?: boolean;
  /** 补到 100% 的时长（毫秒），默认 240 */
  finishDuration?: number;
  /** 淡出时长（毫秒），默认 200 */
  hideDelay?: number;
  /** 是否播放动画，默认 true */
  animated?: boolean;
  /** 额外类名 */
  className?: string;
}

/**
 * 进度条所处阶段。
 * - `idle`：完全不渲染
 * - `running`：加载中，假进度或受控进度推进
 * - `completing`：`loading` 已转 false，正在补到 100%
 * - `fading`：已经 100%，正在淡出
 */
type PageLoaderPhase = "idle" | "running" | "completing" | "fading";

/**
 * 假进度曲线：输入已经过的毫秒数，返回 0 ~ 0.9 的目标值。
 *
 * 必须按**时间**算，不能按帧算。按帧乘系数（每帧取剩余量的百分比）的话，
 * 60Hz 下 0.5 秒就冲到 90%，120Hz 屏幕快一倍，后台标签页里 rAF 停摆则完全不推进。
 *
 * 形状：前 0.9 秒冲到 30%（`1 - e^(-t/0.35)` 起步不突兀），之后指数逼近 90% 但永不到达，
 * 把最后 10% 留给真正的完成信号。
 */
function trickleValue(elapsedMs: number): number {
  const seconds = Math.max(0, elapsedMs) / 1000;
  const head = 0.3 * (1 - Math.exp(-seconds / 0.35));
  const tail = 0.6 * (1 - Math.exp(-Math.max(0, seconds - 0.9) / 2.5));
  return Math.min(0.9, head + tail);
}

/**
 * 页面加载进度条
 * 路由切换、首屏加载这类「不知道确切进度」的场景用它，比全屏遮罩打扰更小。
 *
 * 不传 `progress` 时按假进度推进：快速到 0.3 左右，之后越来越慢并停在 0.9，
 * 等 `loading` 转 false 再补到 1 并淡出——避免进度条卡在某个数字上不动。
 *
 * 收尾刻意分成两段：先补到 100%（`finishDuration`），停住，再淡出（`hideDelay`）。
 * 一段到底的话「到 100%」和「变透明」同时发生，看起来像是没跑完就消失了。
 * @param props 加载状态、进度、高度与收尾参数
 * @returns 进度条元素；完全隐藏时返回 null
 */
export function PageLoader({
  loading = false,
  progress,
  height = 2,
  tone = "primary",
  fixed = true,
  finishDuration = 240,
  hideDelay = 200,
  animated = true,
  className,
}: PageLoaderProps) {
  const controlled = typeof progress === "number";
  const [value, setValue] = useState(0);
  const [phase, setPhase] = useState<PageLoaderPhase>("idle");
  /**
   * `phase` 的镜像。
   * effect 里判断「当前是不是在跑」必须读它而不是读 state：把 `phase` 放进依赖数组，
   * `setPhase` 会立刻重新触发 effect，收尾逻辑于是跑第二遍——重设定时器、再写一次 100%，
   * 最终卸载时机错乱。
   */
  const phaseRef = useRef<PageLoaderPhase>("idle");
  /** `value` 的镜像：假进度起点要读最新值，而 effect 里拿到的是旧闭包 */
  const valueRef = useRef(0);
  const finishTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  /** 同步写回 value 与它的镜像 */
  function commitValue(next: number) {
    valueRef.current = next;
    setValue(next);
  }

  /** 同步写回 phase 与它的镜像，避免两处取值不一致 */
  function commitPhase(next: PageLoaderPhase) {
    phaseRef.current = next;
    setPhase(next);
  }

  /**
   * 清理收尾定时器与假进度帧。
   * 假进度靠 rAF 推进，快速开合时必须显式取消，否则会在卸载后继续 setState。
   */
  function clearTimers() {
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }

  useEffect(() => {
    clearTimers();

    if (loading) {
      if (controlled) {
        commitValue(Math.min(1, Math.max(0, progress)));
        commitPhase("running");
        return;
      }
      // 从当前值继续推进，不清零：连续两次导航之间不该看到进度条「倒退」
      commitPhase("running");
      const startedAt = Date.now();
      // 起点取当前值，避免第二次导航时进度条从 0 重来
      const startFrom = valueRef.current;
      const tick = () => {
        const target = Math.max(startFrom, trickleValue(Date.now() - startedAt));
        commitValue(target);
        if (target >= 0.9) {
          rafRef.current = null;
          return;
        }
        rafRef.current = window.requestAnimationFrame(tick);
      };
      rafRef.current = window.requestAnimationFrame(tick);
      return;
    }

    // 没在跑就什么都不做，避免初次渲染就把进度条拉到 100%
    const phaseNow = phaseRef.current;
    if (phaseNow === "idle") return;

    // 已经在收尾 / 淡出：不重新开始，避免 loading 反复抖动时把 100% 重置
    if (phaseNow === "completing" || phaseNow === "fading") return;

    // 关掉动画或系统要求减弱动效时没有可见过渡，直接收起，不再空等两段定时器
    if (!animated || prefersReducedMotion()) {
      commitPhase("idle");
      commitValue(0);
      return;
    }

    commitPhase("completing");
    commitValue(1);
    finishTimerRef.current = window.setTimeout(() => {
      finishTimerRef.current = null;
      commitPhase("fading");
      hideTimerRef.current = window.setTimeout(() => {
        hideTimerRef.current = null;
        commitPhase("idle");
        commitValue(0);
      }, hideDelay);
    }, finishDuration);
  }, [loading, controlled, progress, animated, finishDuration, hideDelay]);

  useEffect(() => clearTimers, []);

  if (phase === "idle") return null;

  const scale = Math.min(1, Math.max(0, value));
  const opacity = phase === "fading" ? 0 : 1;
  // 补到 100% 用 finishDuration，淡出走 hideDelay；其余阶段的追赶用 fast，避免受控进度一顿一顿
  const duration =
    phase === "completing" ? finishDuration : phase === "fading" ? hideDelay : DURATION.fast;

  return (
    <div
      data-star-page-loader=""
      data-phase={phase}
      data-tone={tone}
      data-fixed={String(fixed)}
      data-animated={String(animated)}
      data-controlled={String(controlled)}
      role="progressbar"
      aria-label="页面加载进度"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(scale * 100)}
      aria-hidden={phase === "fading" || undefined}
      className={cn(
        "inset-x-0 top-0 overflow-hidden bg-transparent",
        fixed ? "fixed" : "absolute",
        className,
      )}
      style={{ height, zIndex: "var(--star-z-sticky)" }}
    >
      <div
        data-star-motion=""
        data-star-page-loader-bar=""
        className={cn(
          "h-full w-full origin-left",
          tone === "primary" ? "bg-[var(--star-primary)]" : "bg-[var(--star-fg-2)]",
        )}
        style={{
          transform: `scaleX(${scale})`,
          opacity,
          transitionProperty: animated ? "transform,opacity" : "none",
          transitionDuration: `${animated ? duration : 0}ms`,
          transitionTimingFunction: "var(--star-ease-out)",
        }}
      />
    </div>
  );
}
